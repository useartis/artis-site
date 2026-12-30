// "2027-03-12" vira "12/3/2027"
export const dia = (data: string) => data.split('-').map(Number).reverse().join('/');
