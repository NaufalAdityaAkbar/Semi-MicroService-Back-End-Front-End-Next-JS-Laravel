#!/bin/sh
set -e

# Ensure storage permissions
chmod -R 775 storage bootstrap/cache

# Run composer install if missing
if [ ! -d "vendor" ]; then
    composer install --no-progress --no-interaction
fi

# Execute the main command
exec "$@"
