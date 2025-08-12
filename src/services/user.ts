import myAxios from "../plugins/myAxios.ts";
import { setCurrentUserState } from "../states/user.ts";

export const getCurrentUser = async () => {
    // 使用缓存，如果系统用户量不大的话，用缓存反而麻烦
    // const currentUser = getCurrentUserState();
    // if (currentUser) {
    //     return currentUser;
    // }
    const res = await myAxios.get("/user/current");
    if (res.code === 0) {
        setCurrentUserState(res.data);
        return res.data;
    }
    return null;
}