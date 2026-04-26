const API_URL = 'http://localhost:1337/api/products?';

export async function getProducts(limit = 0) {
  if(limit === 0){
    const res = await fetch(API_URL+'populate=*');
      if (!res.ok) {
    throw new Error('Error fetching products');
  }

  const data = await res.json();

  return data.data;
  }
  else{
    const res = await fetch(API_URL+`pagination[pageSize]=${limit}&populate=*`);
      if (!res.ok) {
    throw new Error('Error fetching products');
  }

  const data = await res.json();

  return data.data;
  }


}