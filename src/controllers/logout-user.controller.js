/**
 * Controller: Logout User
 * POST /rest/onboardings/logout
 *
 * Requires: authenticate middleware (must be logged in to log out)
 * Flow: clear the auth_token cookie → return 200
 */

const logoutUserService = require('../services/logout-user.service');



    return res.status(200).json({
      status: 'success',
      message: 'Logged out successfully',
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { logoutUserController };
