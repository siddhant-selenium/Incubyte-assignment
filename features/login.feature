@login
Feature: Login and Account Overview on ParaBank
  As a registered ParaBank customer
  I want to log in with my credentials
  So that I can view my account balance after signing in

  @smoke @regression @positive @e2e
  Scenario: Register, sign in and read the post-login displayed amount
    Given I have registered a new ParaBank account
    When I log in with the newly created account
    Then I should be logged in successfully
    And the accounts overview page should be displayed
    And the post-login displayed amount should be logged

  @regression @negative
  Scenario: Login fails with an invalid password
    Given I have registered a new ParaBank account
    When I log in with an incorrect password
    Then I should see a login error message
    And I should not be logged in

  @regression @negative
  Scenario Outline: Login is rejected for unknown or empty credentials
    Given I am on the ParaBank login page
    When I attempt to log in with username "<username>" and password "<password>"
    Then I should see a login error message

    Examples:
      | username        | password    |
      | ghost_user_0001 | wrongPass99 |
      |                 |             |

  @regression @negative
  Scenario: Login fails when only the username is provided
    Given I have registered a new ParaBank account
    When I log in with my username and a blank password
    Then I should see a login error message
    And I should not be logged in

  @regression @edge
  Scenario: Login is case-sensitive for the username
    Given I have registered a new ParaBank account
    When I log in using my username in uppercase
    Then I should see a login error message
    And I should not be logged in

  @regression @edge
  Scenario: Leading and trailing spaces around the username are not trimmed
    Given I have registered a new ParaBank account
    When I log in with my username padded with spaces
    Then I should see a login error message
    And I should not be logged in

  @regression @negative @security
  Scenario: SQL-injection style credentials are rejected
    Given I am on the ParaBank login page
    When I attempt to log in with username "admin' OR '1'='1" and password "x"
    Then I should see a login error message
