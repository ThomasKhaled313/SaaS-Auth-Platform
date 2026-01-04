const authService = require("./auth.service");
const jwt = require('jsonwebtoken');
const { generateRefreshToken } = require('./refreshToken.service');
const RefreshToken = require('./refreshToken.model');
const User = require('../users/user.model');

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const tenantId = req.tenant._id;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await authService.login({
      tenantId,
      email,
      password,
    });
    const ipAddress = req.ip;

    const refreshToken = await generateRefreshToken(user, ipAddress);

    const accessToken = jwt.signToken({
      userId: user._id,
      tenantId: tenantId,
      role: user.role,
    });

    res.status(200).json({
      message: "Login successful",
      accessToken,
      refreshToken: refreshToken.token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};

const signup = async (req, res) => {
  try {
    const { tenantName, tenantSlug, name, email, password } = req.body;

    if (!tenantName || !tenantSlug || !name || !email || !password) {
      return res.status(400).json({ message: "All field are required" });
    }

    const { tenant, user, token } = await authService.signupTenant({
      tenantName,
      tenantSlug,
      name,
      email,
      password,
    });

    res.status(201).json({
      message: "Tenant and owner created successfully",
      tenant: {
        id: tenant._id,
        name: tenant.name,
        slug: tenant.slug,
      },
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    });

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const ipAddress = req.ip;

    if (!refreshToken) {
      return res.status(400).json({ message: 'Refresh token is required' });
    }

    const tokenDoc = await RefreshToken.findOne({ token: refreshToken });

    if (!tokenDoc || tokenDoc.isRevoked) {
      return res.status(401).json({ message: 'Invalid refresh token' });
    }

    if (tokenDoc.expiresAt < new Date()) {
      return res.status(401).json({ message: 'Refresh token expired' });
    }

    const user = await User.findById(tokenDoc.userId);

    if (!user || !user.isActive) {
      return res.status(401).json({ message: 'User inactive' });
    }

    tokenDoc.isRevoked = true;
    tokenDoc.revokedByIp = ipAddress;
    await tokenDoc.save();

    const newRefreshToken = await generateRefreshToken(user, ipAddress);

    // Create new access token
    const accessToken = jwt.sign(
      {
        sub: user._id,
        tenantId: user.tenantId,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );

    res.json({ accessToken, refreshToken: newRefreshToken.token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const logout = async (req, res) => {
  try {
    const {refreshToken} = req.body;
    const ipAddress = req.ip;

    if(!refreshToken) {
      return res.status(400).json({ messgae: 'Refresh token required'});
    }

    const tokenDoc = await RefreshToken.findOne({ token: refreshToken});

    if(!tokenDoc) {
      return res.json({ message: "Logged out"});
    }

    tokenDoc.isRevoked = true;
    tokenDoc.revokedByIp = ipAddress;
    await tokenDoc.save();

    res.json({ message: "Logged out successfully"});
  } catch (error) {
    res.status(500).json({ message: error.message})
  }
}


module.exports = {
  login,
  signup,
  refreshToken,
  logout
};
