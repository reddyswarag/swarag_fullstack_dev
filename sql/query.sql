-- SELECT * FROM cars
--     WHERE ( 
--         brand NOT IN ('Ford', 'Triumph', 'Chevrolet', 'Dodge') 
--         OR price < 50000)
--         AND sold IS FALSE;


-- SELECT * FROM cars
--     WHERE color NOT IN ('red', 'blue', 'white')
--     AND brand NOT IN ('Aston Martin', 'Bentley', 'Jaguar')
--     AND sold IS FALSE;

-- SELECT * FROM cars
--     WHERE ((
--         brand = 'Dodge'
--         AND year BETWEEN 1960 AND 1969)
--     OR (
--         brand IN ('Ford', 'Triumph')
--         AND year BETWEEN 1970 AND 1979
--     )) AND sold IS FALSE;



-- ORDER BY

-- SELECT * FROM cars
--     WHERE (
--         condition != 5
--         AND sold IS FALSE
--     ) 
--     ORDER BY condition DESC, price;


LIMIT

SELECT * FROM cars
    ORDER BY price DESC
    LIMIT 1;

SELECT * FROM cars
    WHERE color LIKE '%red%'
    AND sold IS FALSE
    ORDER BY price
    LIMIT 5;


