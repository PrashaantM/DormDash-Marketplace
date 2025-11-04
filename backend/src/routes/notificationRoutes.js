/**
 * notificationRoutes.js
 *
 * Defines all API endpoints related to notifications.
 * 
 * Responsibilities:
 * - Map HTTP methods and URLs to notificationController functions
 * - Apply authentication middleware to ensure only the intended user can access notifications
 * 
 * Example routes:
 * GET /api/notifications              -> Get all notifications for the logged-in user
 * PUT /api/notifications/:id/read     -> Mark a notification as read
 * DELETE /api/notifications/:id       -> Delete a notification
 */
