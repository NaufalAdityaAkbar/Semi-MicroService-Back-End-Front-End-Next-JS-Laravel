// Announcement Type Definition
export interface Announcement {
    id: string;
    title: string;
    content: string;
    excerpt: string;
    category: string;
    author: string;
    publishedAt: string;
    imageUrl: string;              // Required for digital signage
    isPinned: boolean;
    isArchived: boolean;           // Archive status
    tags: string[];
    views: number;
}

export interface AnnouncementCategory {
    id: string;
    name: string;
    color: string;
    icon: string;
}

export interface AnnouncementFormData {
    title: string;
    excerpt: string;
    content: string;
    category: string;
    isPinned: boolean;
    isArchived: boolean;
    tags: string;
    image?: File;
}
