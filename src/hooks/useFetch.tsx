import {useEffect, useState} from "react";

export const useFetch = <T,>(url: string) => {
        const [object, setObject] = useState<T>();
        useEffect(() => {

            fetch(url)
                .then(value => value.json())
                .then(object => {
                    setObject(object);
                })
        }, []);
        return object;
}
