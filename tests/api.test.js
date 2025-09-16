const baseURL = 'https://jsonplaceholder.typicode.com/';



describe('API /posts End-point TEST', ()=> {
  test('GET /posts end-point', async ()=> {
     const response = await fetch (`${baseURL}/posts`);
     expect(response.status).toBe(200); // Check if status code is 200
     expect(response.ok).toBe(true);  // Check if response is successful

     // Check if the Content-Type header is application/json
     expect(response.headers.get('Content-Type')).toMatch('application/json');

     // Check the json body structure
     const data = await response.json();
     const firstData = data[0];
     expect(Array.isArray(data)).toBe(true);
     expect(firstData).toHaveProperty('userId');
     expect(firstData).toHaveProperty('id');
     expect(firstData).toHaveProperty('title');
     expect(firstData).toHaveProperty('body');
     
     // Check specific type of properties
     expect(typeof firstData.userId).toBe('number');
     expect(typeof firstData.id).toBe('number');
     expect(typeof (firstData.title)).toBe('string');
     expect(typeof firstData.body).toBe('string');     
     
     // Checking specific prooperties of a particular object with specific id
     const dataFromId99 = data.find(item => item.id === 99);
     expect(dataFromId99.userId).toBe(10);
     expect(dataFromId99.title).toContain('eligendi possimus magni');

     //Checking the size of it
     console.log(data.length);
     expect(data.length).toBe(100);
     
  });

  test('Checking POST /posts', async ()=>{
    const newPost = { title:"New post KS2", body:"New post to check for API Test2"}

    const response = await fetch(`${baseURL}/posts`,{
        method: 'POST',
        headers: {'Content-type':'application/json charset=UTF-8'},
        body : JSON.stringify(newPost)
    });
    
    expect(response.ok).toBe(true);  // Check the response
    expect(response.status).toBe(201); // Check the status
    console.log("------- data-------")
    const data = await response.json();

    console.log(data)
    expect(data.id).toBe(101);
    // expect(data.title).toBe("New post KS2");
    // expect(data.body).toBe('New post to check for API Test2');

  })

  test('Checking PUT request for /posts', async ()=> {
    const updatedPost = { id: 1, title: 'updated title', body: 'updated body', userId: 1 };

    const response = await fetch(`${baseURL}/posts/1`, {
      method: 'PUT',
      headers: { 'Content-type': 'application/json; charset=UTF-8' },
      body: JSON.stringify(updatedPost),
    });

    expect(response.ok).toBeTruthy();
    const body = await response.json();

    // check each field
    expect(body.id).toBe(1);
    expect(body.title).toBe('updated title');
    expect(body.body).toBe('updated body');
    expect(body.userId).toBe(1);

     const getRes = await fetch(`${baseURL}/posts`)
     const data = await getRes.json();
     console.log (data.filter(item => (item.id == 1 && item.userId ==1)))
  })

   test.only('Check DELETE for /posts', async () => {
     const response = await fetch(`${baseURL}/posts/1`,{method: 'DELETE'})

     expect(response.ok).toBe(true);
     expect(response.status).toBe(200);

   })

});