#!/bin/sh

# Ensure storage directories exist with correct permissions
echo "Setting up storage directories..."

# Create directories if they don't exist
mkdir -p /var/www/html/storage/app/public/assets/announcements
mkdir -p /var/www/html/storage/framework/cache
mkdir -p /var/www/html/storage/framework/sessions
mkdir -p /var/www/html/storage/framework/views
mkdir -p /var/www/html/storage/logs

# Set permissions
chown -R www-data:www-data /var/www/html/storage
chmod -R 775 /var/www/html/storage
chmod -R 775 /var/www/html/bootstrap/cache

echo "Storage setup complete!"

# Execute the CMD from Dockerfile
exec "$@"
