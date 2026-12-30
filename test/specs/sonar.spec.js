import properties from '../../sonar-project.properties?raw'

describe('SonarCloud settings', () => {
  it('runs the scanner with the Java 21 of the runner', () => {
    expect(properties).toMatch(
      /^sonar\.scanner\.javaExePath=\$\{env\.JAVA_HOME_21_X64\}\/bin\/java$/m
    )
  })
})
