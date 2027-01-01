import { useState } from "react";

export function useFields(initialValues) {
    const [values, setValues] = useState(initialValues);

    function handleChange(event) {
        const { name, value } = event.target;
        setValues(prev => ({ ...prev, [name]: value }));
    }

    function reset(newValues = initialValues) {
        setValues(newValues);
    }

    return { values, handleChange, reset };
}