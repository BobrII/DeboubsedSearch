export interface IGitHubUser{
    id: number;
    login: string;
    avatar_url: string;
    html_url: string;
}

export interface IGitHubSearchResponce{
    total_count: number;
    incomplete_results: boolean;
    items: IGitHubUser [];
}