// Port — kept out of the entity so domain code never imports bcrypt directly.
export interface PasswordHasher {
  hash(plainPassword: string): Promise<string>;
  compare(plainPassword: string, hash: string): Promise<boolean>;
}
