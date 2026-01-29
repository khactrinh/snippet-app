export interface Snippet {
    _id: string;
    title: string;
    language: string;
    code: string;
    tags?: string[];
    createdAt: string;
}

export interface SnippetApiResponse {
    data: Snippet[];
    total: number;
    page: number;
    totalPages: number;
}
