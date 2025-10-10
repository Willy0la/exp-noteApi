import { config } from "dotenv";
//using config to load the variable from their current path
config({path: `.env.${process.env.NODE_ENV ||'development.local'}`})


//deconstructing and export each env variable using process.env  so we can call the variable anywhere
export const{ PORT, DB_URI,JWT_TOKEN,JWT_TTL, NODE_ENV} = process.env 