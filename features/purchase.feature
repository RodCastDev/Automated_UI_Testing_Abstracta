Feature: Purchase product

  Scenario: Successful purchase
    Given I open homepage
    When I select a product
    And I add it to cart
    And I complete purchase form
    Then The purchase should be successful
