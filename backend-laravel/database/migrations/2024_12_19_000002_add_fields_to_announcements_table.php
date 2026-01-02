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
            $table->string('category')->default('Umum')->after('status');
            $table->text('excerpt')->nullable()->after('content');
            $table->boolean('is_pinned')->default(false)->after('status');
            $table->integer('views')->default(0)->after('published_at');
            $table->json('tags')->nullable()->after('views');
            
            $table->index('category');
            $table->index('is_pinned');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('announcements', function (Blueprint $table) {
            $table->dropColumn(['category', 'excerpt', 'is_pinned', 'views', 'tags']);
        });
    }
};
