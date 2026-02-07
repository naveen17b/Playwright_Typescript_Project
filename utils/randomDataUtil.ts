import { faker } from "@faker-js/faker";

export class RandomDataUtil {
  static getFirstName() {
    return faker.person.firstName();
  }

  static getLastName() {
    return faker.person.lastName();
  }

  static fullName() {
    return faker.person.fullName();
  }

  static EmailID() {
    return faker.internet.email();
  }

  static enterTelephoneNumber() {
    return faker.phone.number();
  }

  static getpassword() {
    return faker.internet.password();
  }

  static getRandomCountry() {
    return faker.location.country();
  }

  static getRandomState() {
    return faker.location.state();
  }

  static getRandomCity() {
    return faker.location.city();
  }

  static getRandomPin() {
    return faker.location.zipCode();
  }

  static getRandomAddress() {
    return faker.location.streetAddress();
  }
}
