// features/feed/types.ts
type BasePost = {
    id: string;
    timeAgo: string;
    location: string;
    caption: string;
    tags: string[];
    likes: number;
    comments: number;
    cta: string | null;
};

export type SinglePostData = BasePost & { type: "single"; image: string };
export type DoublePostData = BasePost & { type: "double"; images: [string, string] };
export type VideoPostData = BasePost & { type: "video"; thumbnail: string; duration: string };

export type Post = SinglePostData | DoublePostData | VideoPostData;