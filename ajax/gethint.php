<?php

$a[] =  "Ram";
$a[] = "Rama";
$a[] =  "Rameshower";
$a[] = "Hari";
$a[] = "HariDevi";
$a[] = "Harilal";

$q = $_REQUEST["q"];
$hint = "";
if($q !== ""){
    $q = strtolower($q);
    $len = strlen($q);
    foreach($a as $name){
        if($q == strtolower(substr($name, 0, $len))){
            if($hint == ""){
                $hint = $name;
            }
            else{
                $hint .= ",$name";
            }
        }
    }
    echo $hint === "" ? "no suggestion": $hint;
    
}


