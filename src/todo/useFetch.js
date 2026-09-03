import {useEffect, useState} from 'react';

const useFetch = (url)=>{
    const [result, setResult] = useState(null);
     const fetchAPI = async () =>{
        try {
            const res = await fetch(url);
            const data = await res.json();
            setResult(data);

        }catch(error){
            console.log(error)
        }
     }

     useEffect(()=>{
     fetchAPI()
     }, [url])
     return result;

}

export default useFetch;