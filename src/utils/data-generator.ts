import { faker } from '@faker-js/faker';

export interface UserData {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  ssn: string;
  username: string;
  password: string;
}

export class DataGenerator {
  public static generateUser(): UserData {
    const uniqueSuffix = `${Date.now()}${faker.number.int({ min: 100, max: 999 })}`;

    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      address: faker.location.streetAddress(),
      city: faker.location.city(),
      state: faker.location.state({ abbreviated: true }),
      zipCode: faker.location.zipCode(),
      phone: faker.string.numeric(10),
      ssn: `${faker.string.numeric(3)}-${faker.string.numeric(2)}-${faker.string.numeric(4)}`,
      username: faker.person.firstName() + faker.person.lastName(),
      password: `Pwd@${faker.string.alphanumeric(6)}`,
    };
  }
}