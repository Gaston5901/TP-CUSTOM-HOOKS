





import { useState, useCallback } from 'react';

function useToggle(initialValue = false, toggleValue = !initialValue) {
   const [value, setValue] = useState(initialValue);

   const toggle = useCallback(() => {
      setValue((prev) => (prev === initialValue ? toggleValue : initialValue));
   }, [initialValue, toggleValue]);

   const setSpecificValue = useCallback((newValue) => {
      setValue(newValue);
   }, []);

   return [value, toggle, setSpecificValue];
}

export default useToggle;
