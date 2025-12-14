// Users API Types

export interface User {
  /** 用户ID */
  id: number;
  /** 用户名 */
  name: string;
  /** 用户邮箱 */
  email: string;
  /** 头像URL */
  avatar?: string;
}

