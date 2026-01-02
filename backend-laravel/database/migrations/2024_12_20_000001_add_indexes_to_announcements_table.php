<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('announcements', function (Blueprint $table) {
            // Only add indexes that don't already exist
            // status and published_at already have indexes from create migration
            // category and is_pinned already have indexes from add_fields migration
            
            $table->index('created_by'); // For joining with users
            $table->index(['status', 'published_at']); // Composite index for common query
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('announcements', function (Blueprint $table) {
            $table->dropIndex(['created_by']);
            $table->dropIndex(['status', 'published_at']);
        });
    }
};
