SELECT * FROM cars
    WHERE (year IN (1961, 1963, 1965, 1967, 1969)
    AND condition >= 3)
    AND sold IS FALSE;