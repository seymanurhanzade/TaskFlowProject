export interface ListWorkspaceMember {
    id: string,
    JoinedAt?: Date,
    userId: string,
    listMemberUsers: listMemberUsers
}

export interface listMemberUsers {
    id: string,
    userName: string,
    surname: string;
    email: string;
    avatarUrl?: string;
}