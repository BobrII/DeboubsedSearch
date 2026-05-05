import type { IGitHubUser } from "../types";

interface IResultTableProps{
    data: IGitHubUser[];
    isSearching: boolean;
    error: string | null;
    isUser: boolean;
}


export const ResultTable = ({ data, isSearching, error, isUser }: IResultTableProps) => {

    return(
        <>
            {isSearching && (
                <div className="flex justify-center my-8 ">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
                </div>
            )}
            {error && (
                <div className="bg-red-100 text-red-700 max-w-5xl rounded-lg my-4 text-center">
                    {error}
                </div>
            )}
            {!isUser && (<p>User not found...</p>)}
            {data && !isSearching && !error && (
                
                <div className="flex flex-col gap-3 max-w-5xl w-[57%]">
                    {data.map((e, item) => (
                        <a key={item} target="_blank" href={`${e.html_url}`}>
                            <div className="flex max-w-5xl bg-white rounded-[10px] justify-between p-[20px] ">
                                <div className="flex gap-4 items-center">
                                    <img src={`${e.avatar_url}`} className="rounded-full w-[50px] h-[50px]"/>
                                    <p className="text-[23px]">{e.login}</p>
                                </div>
                                <div className="flex items-center hidden sm:block">
                                    <p className="text-[20px]">Go to Profile</p>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            )}
        </>
    )
}