export interface IUser{
  _id:string;
  name:string;
  role:string;
  email:string;
}
export interface IUsersRes {
  message:string;
  data:IUser[];
}
