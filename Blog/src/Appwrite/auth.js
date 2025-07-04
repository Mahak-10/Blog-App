import conf from "../conf/conf";
import { Client, Account, ID } from "appwrite";


export class AuthService {
      client = new Client();
      account;

      

      constructor()
        {
            this.client = new Client()
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectid); 
            this.account=new Account(this.client);
        }

        //  sign up
        async createAccount({email,password,name})
        {
            try
            {
                const user=await this.create(ID.unique(),email,password,name);
                if(user)
                {
                    return this.login({email,password});
                }
                else return user;
            }
            catch(error)
            {
                 console.log("error in sign up");
            }
        }

        //sign in
        async login({email,password,name})
        {
            try
            {
                return  await account.createEmailPasswordSession(email, password);
            }
            catch(error)
            {
              console.log("error in login");
            }
        }

        //check login session/whether login or not
        async getCurrentUser()
        {
            try
            {
               return await account.get();
            }
            catch(error)
            {
                 console.log("error in getCurrentUser");
                 console.log(error);
            }
            return null;
        }

        async logout()
        {
            try
            {
               return await account.deleteSession();
            }
            catch(error)
            {
               cosole.log("error in logout");
            }
        }
    }
      

const authService=new AuthService();
export default authService;

