export  interface  signupRequest {

  username:string;
  email:string;
  password:string;
  cnfpassword:string;
}

export interface LoginRequest {
  username:string;
  email:string;
  password:string;
}

export  interface ApiResponse {
  message: string;
}
