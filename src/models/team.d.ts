// 队伍类别
import type {UserType} from "./user";

export type TeamType = {
    id: number;
    name: string;
    description: string;
    expireTime?: Date;
    maxNum: number;
    status: number;
    password?: string;
    createUser?: UserType;
    hasJoin: boolean;
    hasJoinNum?: number;
    createTime: Date;
    updateTime: Date;
};