@registration
Feature: User Registration on ParaBank
  As a new visitor to ParaBank
  I want to register for an online banking account
  So that I can access banking services

  Background:
    Given I am on the ParaBank registration page

  @smoke @regression @positive
  Scenario: Successfully register a brand-new user with valid details
    When I register with a newly generated unique user
    Then I should see a registration success message
    And the welcome message should confirm my account is active

  @regression @negative
  Scenario: Registration fails when mandatory fields are left blank
    When I submit the registration form without entering any details
    Then I should see validation errors for the required fields

  @regression @negative
  Scenario: Registration fails when passwords do not match
    When I register with a user whose confirm-password does not match
    Then I should see a password mismatch validation error

  @regression @edge
  Scenario: Registration fails when reusing an already-registered username
    Given I have already registered a unique user
    When I attempt to register again with the same username
    Then I should see a duplicate username error

  @regression @negative
  Scenario Outline: Registration fails when a single mandatory field is missing
    When I register with a valid user but the "<field>" field is empty
    Then I should see validation errors for the required fields

    Examples:
      | field     |
      | firstName |
      | lastName  |
      | address   |
      | city      |
      | state     |
      | zipCode   |
      | username  |
      | password  |

  @regression @edge
  Scenario: Registration succeeds with boundary-length single-character names
    When I register with single-character first and last names
    Then I should see a registration success message

  @regression @edge
  Scenario: Registration accepts names containing special and accented characters
    When I register with special characters in the name fields
    Then I should see a registration success message

  @regression @edge
  Scenario: Whitespace-only mandatory fields are treated as empty
    When I register with whitespace-only values in mandatory fields
    Then I should see validation errors for the required fields
