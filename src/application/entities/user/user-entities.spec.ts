import { User } from './user-entities';

describe('Notification', () => {
  it('should be able to create a user', () => {
    const user = new User({
      email: 'marcos.vinicius@primi.com',
      name: 'Marcos',
    });
    expect(user).toBeTruthy();
  });
});
