import React, { useState } from 'react'

const useDebounce = (value, delay= 500) => {
    const [debouncedValue, setDebouncedValue] = useState(value)
    useEffect(()=>{
        const timer = setTimeout(()=>{
          setDebouncedValue(value)
        }, delay)
        return () => clearTimeout(timer)
    }, [value, delay])

}

export default useDebounce


// const useThrottle = (value, delay = 300) =>{
//     const [throttledValue, setThrottledValue] = useState(value);
//     const lastCallRef = useRef(Date.now());
//     useEffect(()=>{
//         const now = Date.now();
//         const remaining = now- lastCallRef.current;
//         if(remaining<= 0){
//             setThrottledValue(value);
//             lastCallRef.current = now;
//         }
        
//     },[value,delay])
// }



import { useRef, useCallback } from "react";

function useThrottleCallback(callback, delay = 300) {
  const lastCall = useRef(0);

  return useCallback(
    (...args) => {
      const now = Date.now();

      if (now - lastCall.current >= delay) {
        lastCall.current = now;
        callback(...args);
      }
    },
    [callback, delay]
  );
}

export default useThrottleCallback;

const handleScroll = useThrottleCallback(() => {
  console.log("Scroll position:", window.scrollY);
}, 200);

useEffect(() => {
  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, [handleScroll]);
