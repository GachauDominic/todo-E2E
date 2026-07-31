describe('Cypress with TypeScript', () => {
  it('runs a typed spec', () => {
    const message: string = 'Cypress is configured for TypeScript';

    expect(message).to.contain('TypeScript');
  });
});
