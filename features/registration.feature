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
