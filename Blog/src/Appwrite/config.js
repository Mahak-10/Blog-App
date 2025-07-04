import conf from "../conf.js";
import { Client, Databases, ID,Storage,Query} from "conf.appwrite";

export class ConfigService
{
    client=new Client();
    databases;
    storage;

    constructor()
    {
        this.client()=new Client
    .setEndpoint(conf.appwriteUrl)
    .setProject(conf.appwriteProjectid);

    this.databases =new Databases(this.client);
    this.storage =new Storage(client);
    }

    //create post
    async createPost({tittle,slug,content,featuredImage,status,userId})
    {
        try
        {
               return await databases.createDocument(conf.appwriteDatabaseid,conf.appwriteCollectionid,ID.unique(),
    {tittle,slug,content,featuredImage,status,userId});
        }
        catch(error)
        { 
            console.log("error in createPost");

        }
    }

    //update post
     
    async UpdatePost(slug,{tittle,content,featuredImage,status})
    {
        try
        {
          return await databases.updateDocument(
            conf.appwriteDatabaseid,
            conf.appwriteCollectionid,
            slug, 
           {tittle,content,featuredImage,status}, );
        }
        catch(error)
        {
            console.log("error in updatePost");
        }
    }

    //delete post
   
    async deletePost(slug)
    {
        try
        {
            await databases.deleteDocument(
                 conf.appwriteDatabaseid, // databaseId
                 conf.appwriteCollectionid, // collectionId
                 slug // documentId
     );
return true;

        }
        catch(error)
        {
            console.log("error in deletePost");
            return false;
        }
    }

    //get post
   
    async getPost(slug)
    {
        try
        {
            return await databases.getDocument(
    conf.appwriteDatabaseid, // databaseId
    conf.appwriteCollectionid, // collectionId
    slug, // documentId
    
);
        }
        catch(error)
        {
            console.log("error in getPost");
            return false;
        }
    }

     //get post with query
    async getPostQuery(queries=[Query.equal("status","active")])
    {
        try
        {
           return  await databases.listDocuments(
    conf.appwriteDatabaseid,
    conf.appwriteCollectionid,
    [
        Query.equal("status","active")
       
    ]
);
        }
        catch(error)
        {
            console.log("error in getPostQuery");
        }
    }

     //file upload
    async fileUpload(file)
    {
        try
        {
           return await storage.createFile(
   conf.appwriteBucketid,
    ID.unique(),
    file
);
        }
        catch(error)
        {
         console.log("error in fileUpload");   
         return false;
        }
    }

     //delete file
    async deleteFile(fileId)
    {
        try
        {
           return  await storage.deleteFile(
    conf.appwriteBucketid, // bucketId
    fileId // fileId
);
        }
        catch(error)
        {
        console.log("error in deleteFile");    
        return false;
        }
    }

     //file preview
    async filePreview(fileId)
    {
        try
        {
             return storage.getFilePreview(
    conf.appwriteBucketid, // bucketId
    fileId, // fileId
    
);
        }
        catch(error)
        {
            console.log("error in filePreview");
            return false;
        }
    }
}

const configService=new ConfigService();

export default configService;