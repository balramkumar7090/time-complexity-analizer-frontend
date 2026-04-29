import Api from "./Create"


export const signup=(data)=>{
   return Api.post("/user/signup",data)
}

export const login=(data)=>{
   return Api.post("/user/login",data)
}

export const analyzeCode = async (code) => {
   return Api.post("/optimize", { code });
};