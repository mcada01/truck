import { Gender } from "./enums";

export interface IUserNode {
    id: number;
    name: string;
    type: string;
    // isRoot?: boolean;
    group: number;
    internalId: number;
    identification: number;
    phoneNumber: string | number;
    age: number | null;
    gender: string | null;
    children: UserNode[];
}

export class UserNode implements IUserNode {
    id: number;
    name: string;
    type: string;
    // isRoot: boolean;
    group: number;
    internalId: number;
    identification: number;
    phoneNumber: string | number;
    age: number | null;
    gender: string | null;
    children: UserNode[];

    constructor(user: IUserNode) {
        this.id = user.id;
        this.name = user.name;
        this.type = user.type;
        // this.isRoot = user.isRoot || false;
        this.group = user.group;
        this.internalId = user.internalId;
        this.identification = user.identification;
        this.phoneNumber = user.phoneNumber;
        this.age = user.age;
        this.gender = user.gender;
        this.children = user.children;
    }
}
