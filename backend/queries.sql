
CREATE USER 'votoinformado_23'@'localhost' IDENTIFIED BY 'P@ssw0rdVoto';
CREATE DATABASE votoinf_23;
GRANT ALL ON votoinf_23.* TO 'votoinformado_23'@'%' WITH GRANT OPTION;
FLUSH PRIVILEGES;

USE votoinf_23;

CREATE TABLE candidate_answers (
     id INT NOT NULL AUTO_INCREMENT,
     email VARCHAR(100) NOT NULL,
     estado INT  DEFAULT 0,
     answers JSON,
     PRIMARY KEY (id)
     );