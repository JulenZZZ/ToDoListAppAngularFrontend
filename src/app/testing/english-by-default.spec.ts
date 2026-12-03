// Runs before every spec: tests expect the English texts whatever the language of the machine running them.
beforeEach(() => {
  spyOnProperty(navigator, 'languages').and.returnValue(['en-US']);
});
