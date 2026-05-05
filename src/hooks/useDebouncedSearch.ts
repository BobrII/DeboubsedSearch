import { useEffect, useState } from "react";
import type { IGitHubSearchResponce, IGitHubUser } from "../types";



export const useDebouncedSearch = (query: string, delay: number) => {

    const [results, setResults] = useState<IGitHubUser[]>([]);
    const [isSearching, setIsSearching] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [count, setCount] = useState<number>(0);
    const [isUser, setIsUser] = useState<boolean>(true);

    useEffect(() => {
        const handler = setTimeout(async () =>{
            setIsSearching(true);
            setError(null);
            setIsUser(true);

            try{
                if(!query.trim()){
                    setResults([]);
                    return;
                }else{
                    const response = await fetch(`https://api.github.com/search/users?q=${query}`);
                    if(!response.ok) throw new Error('Loading Error')

                    const data: IGitHubSearchResponce = await response.json();
                    setResults(data.items || []);
                    setCount(data.total_count);
                    console.log(data.items.length)
                    if(query.trim() && data.items.length === 0){
                        setIsUser(false)
                    }
                }
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            }catch (error: any){
                setError(error.message);
            }finally{
                setIsSearching(false);
            }
        }, delay);
        return () => clearTimeout(handler);

    },[delay, query]);

    return {results, isSearching, error, count, isUser}
}

