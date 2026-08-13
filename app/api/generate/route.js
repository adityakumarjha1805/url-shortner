// This  file is used to create api to generate shorturl.


import clientPromise from "@/app/lib/mongodb"

export async function POST(request) {
  const body = await request.json();
const client = await clientPromise;
const db = client.db("bitlinks");
const collection = db.collection("url");

const doc = await collection.findOne({shorturl:body.shorturl})
if(doc){
  return Response.json({success: false,error: true, message: 'URL already generated' })
}

const result = await collection.insertOne({
    url: body.url,
    shorturl: body.shorturl

})

  return Response.json({success: true,error: false, message: 'URL Generated successfully' })
}