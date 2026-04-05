export const Practices = () => {    
    
    const student =[];
    return (
        <>
        {/* <p>{student.length && "No student found"}</p> */}
        {/* <p>{student.length === 0  && "No student found"}</p> first torika  */}
        {/* <p>{!student.length && "No student found"}</p> second torika */}
        <p>{Boolean(!student.length) && "No student found"}</p>

        <p>Number of students: {student.length}</p>
        </>
    );
};
