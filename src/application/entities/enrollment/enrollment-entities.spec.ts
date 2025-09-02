import { Enrollment } from './enrollment-entities';

describe('Enrrolment', () => {
  it('should be able to create a Enrrolment', () => {
    const enrrolment = new Enrollment({
      classId: '123-456-789',
      userId: '7859756-987756-9987',
    });
    expect(enrrolment).toBeTruthy();
  });
});
