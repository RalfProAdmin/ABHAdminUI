interface DecodedToken {
    sub: string;
    jti: string;
    'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier': string;
    'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name': string;
    'http://schemas.microsoft.com/ws/2008/06/identity/claims/role': string;
    // Add other claims if needed
  }

  export interface LoginModel{
    Email: string;
    Password:string;
}

export interface LoginResponse {
    token: string;
    email:string;
    roleId:number;
    userName:string;
    userId:number;
    firstName: string;
    

}

export interface User{
    token:string;
    email: string;
    userName: string;
    userRoleID:number;
    UserId: number;
   
}