import axios from "axios";

export default class User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  avatar: string;

  constructor(data: any) {
    this.id = data.id;
    this.email = data.email;
    this.firstName = data.first_name;
    this.lastName = data.last_name;
    this.avatar = data.avatar;
  }

  // Método para comparar igualdad con otro usuario
  equals(other: User): boolean {
    return (
      this.id === other.id &&
      this.email === other.email &&
      this.firstName === other.firstName &&
      this.lastName === other.lastName &&
      this.avatar === other.avatar
    );
  }

  async hasValidEmailAndAvatar(): Promise<boolean> {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const avatarRes = await axios.get(this.avatar);
    return emailRegex.test(this.email) && this.avatar.startsWith('http') && avatarRes.status === 200;
  }
}
