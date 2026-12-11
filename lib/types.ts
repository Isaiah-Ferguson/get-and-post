//The Student Interface is One to One for our student model
//Even though C# Write GraduationYear ASPNET sends camel so graduationYear works
export interface Student {
    id: number;
    name: string;
    major: string;
    yearGraduated: number;
}
//There is no ID because our DB will create one for us
export interface newStudent {
    name: string;
    major:string;
    yearGraduated: number;
}