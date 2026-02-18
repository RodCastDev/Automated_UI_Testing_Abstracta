Feature: Obtener productos

  Scenario: Extraer productos de las primeras 2 páginas
    Given I open Demoblaze homepage
    When I extract products from first 2 pages
    Then I save the products into a text file
