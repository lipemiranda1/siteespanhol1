/* LA BIBLIA EN 1 AÑO: plan de 365 días, lector, guía de los 66 libros.
   Texto: Reina-Valera 1909 (domínio público), com acentos atualizados. Um arquivo por livro em /biblia. */
(function(){
  var M = window.MODULOS;
  var LIBROS = [["Génesis",50],["Éxodo",40],["Levítico",27],["Números",36],["Deuteronomio",34],["Josué",24],["Jueces",21],["Rut",4],["1 Samuel",31],["2 Samuel",24],["1 Reyes",22],["2 Reyes",25],["1 Crónicas",29],["2 Crónicas",36],["Esdras",10],["Nehemías",13],["Ester",10],["Job",42],["Salmos",150],["Proverbios",31],["Eclesiastés",12],["Cantares",8],["Isaías",66],["Jeremías",52],["Lamentaciones",5],["Ezequiel",48],["Daniel",12],["Oseas",14],["Joel",3],["Amós",9],["Abdías",1],["Jonás",4],["Miqueas",7],["Nahúm",3],["Habacuc",3],["Sofonías",3],["Hageo",2],["Zacarías",14],["Malaquías",4],["Mateo",28],["Marcos",16],["Lucas",24],["Juan",21],["Hechos",28],["Romanos",16],["1 Corintios",16],["2 Corintios",13],["Gálatas",6],["Efesios",6],["Filipenses",4],["Colosenses",4],["1 Tesalonicenses",5],["2 Tesalonicenses",3],["1 Timoteo",6],["2 Timoteo",4],["Tito",3],["Filemón",1],["Hebreos",13],["Santiago",5],["1 Pedro",5],["2 Pedro",3],["1 Juan",5],["2 Juan",1],["3 Juan",1],["Judas",1],["Apocalipsis",22]];               // [nome, capítulos]
  var PAL = [754,556,598,584,480,526,567,553,599,496,587,479,416,573,412,379,611,774,1008,460,675,558,476,1608,651,780,1107,550,769,938,1304,708,463,713,616,848,839,743,590,558,1294,884,854,772,681,729,928,597,662,637,413,577,663,777,553,703,628,866,868,793,283,1224,568,854,615,912,419,660,596,503,716,638,724,425,812,832,502,1014,1164,793,396,919,623,920,750,867,658,741,952,695,419,380,430,937,565,731,898,928,551,564,970,202,1584,1455,847,972,451,583,717,719,483,731,931,469,1281,1044,765,1165,645,1120,1250,786,620,1658,616,606,752,921,318,671,1053,880,1195,314,943,614,691,808,1055,662,542,405,1312,532,605,763,441,1107,945,795,555,809,423,1076,906,731,1361,772,553,739,513,806,524,830,913,535,584,587,599,583,490,555,520,625,762,544,547,452,582,513,1767,753,603,882,1128,662,286,523,698,509,618,513,806,828,1076,726,1234,665,474,810,442,969,240,598,724,889,290,979,1212,493,953,881,618,786,691,685,1140,860,889,1526,456,1071,361,682,629,542,991,357,928,969,1289,661,571,664,445,575,692,975,481,668,378,660,460,462,875,763,424,703,631,1480,894,630,1581,765,656,1142,438,722,770,616,1328,772,364,734,384,864,324,624,832,1057,402,556,628,793,431,377,565,739,884,1053,1020,991,667,876,1036,1355,775,717,784,797,736,1380,1369,792,704,490,966,1468,1985,770,791,1167,918,995,903,896,966,611,1247,661,1306,794,1395,562,697,745,1198,872,907,761,876,1088,1092,674,651,706,809,1002,621,1148,1074,1027,566,725,643,1358,544,889,617,817,333,821,622,1268,730,438,889,344,833,874,348,302,633,762,694,387,583,262,797,549,634,503,501,708,727,774,921,477,588,449,535,442,1315,671,520,844,487,467,437,592,403,463,436,406,933,327,1076,600,419,704,826,851,669,228,815,986,810,685,987,702,1134,854,683,341,920,486,673,533,725,755,901,580,855,352,610,829,623,565,505,1047,629,1229,617,702,890,860,701,759,533,491,440,458,329,623,935,92,563,346,374,311,432,407,337,308,477,326,289,402,377,349,481,312,219,281,434,423,483,397,228,419,82,188,321,400,362,450,591,340,480,549,222,482,378,550,531,262,451,392,118,165,115,134,208,139,275,160,309,312,122,128,83,124,96,178,259,726,258,134,196,493,102,162,306,164,288,181,159,180,440,197,309,292,443,186,603,322,221,330,213,255,113,395,302,177,120,208,308,347,286,150,131,99,357,189,185,170,291,166,113,207,180,152,238,275,89,617,591,85,399,314,372,370,139,173,285,1062,248,268,243,100,245,202,178,274,94,263,735,278,228,208,83,309,156,198,175,141,142,74,155,422,328,505,564,667,570,170,442,121,144,144,108,96,233,234,24,361,2123,76,94,118,84,100,97,85,100,88,98,97,58,234,60,43,295,344,146,142,350,204,182,127,213,261,293,153,274,188,118,62,455,288,472,368,329,501,375,534,237,485,482,451,382,530,511,503,452,364,443,451,453,454,504,513,462,436,435,474,390,565,418,362,674,484,347,494,284,565,483,538,381,263,341,302,324,247,334,350,254,253,312,638,487,513,178,767,340,613,471,514,780,447,118,481,727,209,346,372,220,619,158,356,572,384,500,300,428,323,728,611,898,274,373,512,419,241,604,980,500,235,691,664,566,589,750,648,282,368,508,703,323,633,360,325,432,334,299,491,437,539,573,317,313,494,266,675,692,462,905,686,761,705,715,858,604,702,578,653,452,655,585,586,610,737,553,480,500,426,744,1038,297,1035,688,674,475,838,611,1093,1270,740,718,597,983,566,851,478,618,591,647,401,1098,130,696,180,1030,1013,1219,1551,976,657,714,702,509,270,754,231,702,460,528,417,650,560,371,585,628,678,622,665,180,1589,662,751,304,1388,803,733,1189,641,457,588,798,685,611,604,587,884,941,796,328,1013,745,653,783,1372,714,534,775,870,746,717,668,1003,561,1412,942,1189,932,867,884,767,911,580,1232,335,297,550,129,374,303,199,345,257,401,350,247,283,348,196,422,797,486,364,381,346,372,560,341,388,336,468,562,418,196,242,297,365,331,299,383,357,369,468,339,293,435,361,505,431,479,412,492,402,613,549,280,267,311,276,354,328,630,441,326,420,414,267,673,416,494,512,167,462,555,369,481,957,727,549,670,751,845,635,1010,1217,655,685,617,560,776,625,680,987,752,817,920,881,1455,1226,401,811,631,596,806,837,1169,738,729,1017,1029,665,954,714,1419,821,385,1371,1002,809,895,833,1074,1086,1277,1335,891,1169,1194,746,722,628,691,652,758,885,829,701,1260,1018,973,931,453,725,1003,920,1336,907,1139,749,743,996,1027,748,634,553,657,576,847,922,644,587,596,912,599,783,907,333,1292,783,929,1021,619,571,1115,572,851,852,791,600,885,805,932,669,797,567,614,741,899,717,682,590,544,516,493,457,546,883,657,432,759,387,318,506,668,528,596,341,424,439,296,457,885,294,595,602,638,546,252,746,1046,411,553,335,384,397,429,329,405,514,337,400,639,516,306,436,520,594,571,435,341,466,435,405,603,546,454,580,563,444,436,639,489,450,352,250,459,277,359,417,280,353,322,424,239,277,297,471,474,391,474,286,410,330,250,309,406,312,432,338,351,290,391,571,346,693,715,829,655,483,522,508,364,334,441,576,519,508,431,294,475,563,456,219,679,508,484,493,282,288,586,569,761,593,340,412,503,480,389,561,321,576,488,509,632,248,536,512,734,604,450,687,538];                     // palavras por capítulo (0 a 1188)
  var PLANES = {mixto:"0-1,478,929;2-3,930;4-6,479-480,931;7-8,932;9-10,933;11-14,481;15-16,934;17-18,482,935;19-20,936;21-22,483;23,937;24-25,484;26,938;27-28,485,939;29,940;30,486;31-32,941;33-34,487;35-36,942;37,943;38-40,488;41,944;42-43,489;44-45,945;46-47,946;48-49,490,947;50-51,491,948;52,949;53-55,492;56-57,950;58-59,493;60,951;61-62,494;63-64,952;65,953;66-67,495;68,954;69-71,496;72,955;73-74,956;75-77,497;78,957;79-80,498;81-82,958;83,959;84-85,499;86-87,960;88-89,500;90-91,961;92-93,962;94-95,501;96,963;97-99,502;100-101,964;102,503;103,965;104,966;105-106,504;107-108,967;109-110,505;111-112,968;113,969;114-115,506;116,970;117,507;118-119,971;120,972;121-122,508;123,973;124,509;125,974;126-127,510;128-129,975;130,976;131-132,511;133-134,977;135-136,512;137,978;138,979;139-140,513;141,980;142-143,514;144,981;145,982;146-147,515;148,983;149-150,516;151-152,984;153,985;154-155,517;156,986;157-158,518;159-160,987;161-163,519;164,988;165-166,989;167-170,520;171-172,990;173-174,521;175-176,991;177-178,992;179-180,522;181,993;182-183,523;184,994;185,995;186-188,524;189-190,996;191-192,525;193-194,997;195,526;196-197,998;198-199,999;200-201,527;202-203,1000;204-205,528;206-207,1001;208,1002;209-210,529;211,1003;212-213,530;214,1004;215-216,1005;217-218,531;219,1006;220,532;221-222,1007;223,1008;224-226,533;227-228,1009;229,534;230-231,1010;232-234,535;235-236,1011;237,1012;238-240,536;241-243,1013;244-245,537;246-247,1014;248,1015;249-250,538;251,1016;252-253,539;254-255,1017;256-257,1018;258-259,540;260,1019;261-262,541;263-265,1020;266-268,542;269,1021;270-271,1022;272-273,543;274-276,1023;277-278,544;279,1024;280,1025;281-282,545;283,1026;284,546;285,1027;286,1028;287-289,547;290,1029;291,548;292,1030;293-294,549;295-296,1031;297,1032;298,550;299,1033;300,551;301,1034;302-303,1035;304-305,552;306,1036;307-308,553;309,1037;310,1038;311,554;312-313,1039;314,555;315,1040;316-317,1041;318-319,556;320,1042;321-322,557;323,1043;324-326,558;327,1044;328,1045;329-330,559;331,1046;332-334,560;335,1047;336-337,1048;338-339,561;340-342,1049;343,562;344-346,1050;347-348,1051;349-351,563;352-353,1052;354-357,564;358,1053;359-361,565;362-363,1054;364-365,1055;366-367,566;368-369,1056;370-372,567;373-374,1057;375-376,1058;377-380,568;381-383,1059;384-385,569;386-387,1060;388-389,1061;390-392,570;393-394,571,1062;395,1063;396-397,572,1064;398-399,573,1065;400,574,1066-1067;401,1068;402-404,575;405-406,576,1069;407-408,1070;409-410,577,1071;411,1072;412-414,578,1073;415-416,1074;417-418,579;419,580,1075;420,1076;421-422,581;423-424,1077;425-426,1078;427-428,582;429-431,1079;432-433,583;434-437,1080;438-441,1081;442-444,584,1082;445-448,585,1083;449-452,1084;453-455,586,1085;456-458,587,1086;459-463,588,1087;464-466,1088;467-469,589,1089;470-473,590,1090;474-476,591,1091;477,659-660,592,1092;661-662,1093;663-665,1094;666-668,593,1095;669-674,594,1096;675-678,1097;679-680,595,1098;681,596;682-683,1099;684-687,597;688-689,1100;690-692,1101;693-698,598;699-701,1102;702-706,599;707,1103;708-710,600,1104;711-713,601,1105-1106;714-715,1107;716-718,602;719,603,1108-1109;720-722,604,1110;723-725,605,1111;726-727,606,1112-1113;728-730,607,1114;731-734,608,1115-1116;735-737,609,1117;738-740,610,1118;741-743,611,1119-1120;744-745,612,1121;746-747,613,1122;748-749,1123;750,614,1124;751-752,615,1125;753-754,1126-1127;755-757,616;758-759,617,1128;760-761,618,1129-1130;762-764,619,1131;765-766,620,1132;767-768,1133-1134;769,621,1135;770-771,622,1136;772-773,623,1137;774-775,624,1138;776,1139;777-778,625,1140;779-780,1141;781,626,1142;782-783,1143;784-786,627;787-788,1144;789-791,628;792,1145;793,629,1146;794,1147;795-796,630;797,631,1148;798-800,1149;801-802,632,1150;803-805,1151;806-808,633;809-810,1152;811-812,634,1153;813-814,1154;815-817,635;818,636,1155;819-820,1156;821,637,1157;822-823,1158;824,638;825-826,1159-1160;827-828,639;829-830,1161;831-833,640;834,1162-1163;835-836,641;837-838,1164;839,642,1165;840-841,1166;842,643;843-844,1167;845-846,644;847-848,1168;849-850,645;851,1169-1170;852,646;853,1171;854,647,1172;855-856,1173;857-858,648;859,649,1174;860-862,1175;863-867,1176;868-871,650;872-876,1177;877,651,1178;878-881,652;882-884,1179;885-887,1180;888-892,653;893-895,654,1181;896-899,1182;900-903,1183;904-906,655;907-909,1184;910,656,1185;911-915,1186;916-918,657;919-921,1187;922-924,658;925-928,1188", orden:"0-2;3-6;7-9;10-13;14-17;18-19;20-22;23-24;25-26;27-29;30;31-34;35-36;37-39;40-41;42-43;44-46;47-49;50-52;53-55;56-57;58-60;61-62;63-65;66-68;69-71;72-74;75-77;78-79;80-82;83-84;85-87;88-89;90-93;94-95;96-98;99-101;102;103-104;105-107;108-110;111-113;114;115-116;117-119;120;121-122;123-125;126-127;128-130;131-132;133-135;136-137;138-140;141-142;143-145;146-148;149-150;151-153;154-155;156-157;158-160;161-163;164-165;166-169;170-172;173-175;176-179;180;181-183;184-185;186-189;190-192;193-194;195-196;197-199;200-202;203-205;206-207;208-210;211-212;213-215;216-217;218-219;220-221;222-224;225-227;228-229;230-231;232-235;236-237;238-241;242-244;245-247;248-249;250-251;252-253;254-255;256-258;259-260;261-263;264-266;267-269;270-272;273-275;276-278;279-280;281-282;283-284;285-286;287-288;289-291;292;293-295;296-297;298;299-300;301;302-303;304-306;307-308;309-310;311-312;313-314;315-316;317-318;319-320;321-322;323-325;326-327;328-329;330-331;332-334;335-336;337-339;340-342;343-344;345-347;348-350;351-353;354-357;358-360;361-364;365-366;367-370;371-372;373-375;376-379;380-383;384-386;387-389;390-391;392-394;395-397;398-399;400-401;402-404;405-407;408-410;411-412;413-415;416-418;419-421;422-423;424-425;426-428;429-433;434-436;437-442;443-447;448-453;454-457;458-464;465-468;469-473;474-478;479-488;489-496;497-505;506-512;513-517;518-526;527-535;536-544;545-549;550-555;556-562;563-568;569-579;580-583;584-591;592-595;596-605;606-616;617-626;627-632;633-636;637-641;642-645;646-649;650-653;654-657;658-661;662-666;667-671;672-677;678-681;682-685;686-689;690-694;695-699;700-703;704-707;708-711;712-715;716-718;719-721;722-725;726-729;730-734;735-738;739-743;744-746;747-748;749-751;752-754;755-757;758-760;761-764;765-766;767-769;770-772;773-775;776;777-779;780-782;783-785;786-788;789-792;793;794-795;796-797;798-800;801-804;805-808;809-811;812-814;815-817;818-819;820-821;822-824;825-827;828-829;830-832;833-835;836-837;838-840;841-842;843-845;846-847;848-850;851;852-853;854-855;856-857;858-860;861-865;866-871;872-876;877-881;882-886;887-891;892-896;897-902;903-906;907-910;911-916;917-920;921-924;925-929;930-933;934-935;936-938;939-940;941-942;943-945;946-948;949-950;951-953;954;955-957;958-959;960-962;963-964;965-966;967-968;969-970;971-972;973-974;975-976;977-978;979-980;981-982;983;984-986;987-988;989-991;992-993;994-995;996-997;998-1000;1001-1002;1003;1004-1006;1007-1008;1009-1010;1011-1013;1014-1016;1017-1019;1020-1021;1022-1024;1025-1026;1027-1028;1029-1031;1032-1033;1034-1036;1037-1038;1039-1040;1041-1043;1044-1046;1047-1049;1050-1053;1054-1056;1057-1060;1061-1064;1065-1068;1069-1071;1072-1075;1076-1078;1079-1083;1084-1087;1088-1091;1092-1095;1096-1099;1100-1103;1104-1107;1108-1111;1112-1117;1118-1123;1124-1127;1128-1133;1134-1138;1139-1142;1143-1145;1146-1149;1150-1153;1154-1157;1158-1161;1162-1166;1167-1169;1170-1173;1174-1177;1178-1181;1182-1185;1186-1188"};
  var GUIA = [["De dónde viene todo: la creación, la caída y la familia que Dios elige para bendecir a las demás. Abraham, Isaac, Jacob y José aciertan y se equivocan, como nosotros.","Fíjate en cuántas veces Dios cumple una promesa cuando ya parecía tarde."],
    ["Un pueblo esclavo en Egipto sale libre. Dios llama a Moisés, abre el mar y enseña a vivir en libertad con los diez mandamientos. La segunda parte describe el tabernáculo.","Fíjate en lo que hace Dios antes de pedir algo: primero libera, después enseña."],
    ["Leyes sobre ofrendas, limpieza y fiestas. Es uno de los libros que más cuesta leer. La idea central es sencilla: se puede vivir cerca de un Dios santo.","Si te cansas, busca la palabra “santo” y el capítulo 19, que habla de amar al prójimo."],
    ["Israel pasa cuarenta años en el desierto. Hay censos y listas, pero también quejas, rebeldía y cuidado de Dios en cada etapa.","Fíjate en qué hace el pueblo cuando tiene miedo, y qué hace Dios."],
    ["Moisés se despide. Antes de entrar en la tierra prometida, repasa el camino y repite lo más importante: ama a Dios con todo tu corazón.","Fíjate en la palabra “acuérdate”. ¿Qué no quieres olvidar tú?"],
    ["Josué toma el lugar de Moisés y el pueblo entra en la tierra prometida. Hay batallas duras y un largo reparto de tierras.","Fíjate en el ánimo que Dios le da a Josué en el capítulo 1."],
    ["Un ciclo que se repite: el pueblo olvida a Dios, sufre, clama y Dios envía a alguien a ayudar. Aquí están Débora, Gedeón y Sansón. Hay relatos violentos.","Que la Biblia cuente algo no quiere decir que lo apruebe. Fíjate en lo que pasa cuando cada uno hace lo que quiere."],
    ["Una historia corta y tierna. Rut, viuda y extranjera, decide no abandonar a su suegra Noemí, y su vida cambia en un campo de cebada.","Fíjate en los gestos pequeños de bondad. Casi no hay milagros, pero Dios está en todo."],
    ["Samuel, el último juez; Saúl, el primer rey; y David, el pastor que vence a Goliat. El poder revela lo que cada uno lleva dentro.","Fíjate en la frase de 16:7: el hombre mira lo de afuera, Dios mira el corazón."],
    ["El reinado de David: victorias, un pecado grave y sus consecuencias en la familia.","Fíjate en cómo reacciona David cuando le muestran su error, en el capítulo 12."],
    ["Salomón pide sabiduría y construye el templo, pero su corazón se aparta. Después el reino se divide y aparece el profeta Elías.","Lee despacio el capítulo 3, la oración de Salomón, y el 11, donde pierde el rumbo."],
    ["Eliseo continúa la obra de Elías. Rey tras rey, los dos reinos se alejan de Dios hasta que ambos caen.","Fíjate en los pocos reyes que buscaron a Dios, como Ezequías y Josías."],
    ["Empieza con nueve capítulos de nombres y luego vuelve a contar la vida de David, con atención al templo y a la adoración.","En las listas lee con calma y sin culpa: cada nombre fue una persona. En 4:9-10 está la oración de Jabes."],
    ["La historia de los reyes de Judá, desde Salomón hasta el destierro. Muestra qué cambia cuando un líder busca a Dios.","Fíjate en 7:14 y en la oración de Josafat, en el capítulo 20."],
    ["Los desterrados vuelven a Jerusalén y levantan de nuevo el templo, con oposición y poco dinero.","Fíjate en cómo celebran al poner los cimientos, cuando todavía falta casi todo."],
    ["Nehemías deja un buen puesto para reconstruir los muros de su ciudad. Ora, planea, organiza y no se distrae.","Fíjate en cómo une la oración con el trabajo. En el capítulo 5 enfrenta un problema de deudas."],
    ["Una joven judía llega a ser reina de Persia y arriesga su vida por su pueblo. El libro no menciona a Dios ni una sola vez.","Fíjate en las “casualidades”. ¿Dónde ves a Dios aunque nadie lo nombre?"],
    ["Un hombre bueno lo pierde todo y pregunta por qué. Sus amigos dan discursos, pero no aciertan. Al final habla Dios.","No todo lo que dicen los amigos es correcto. Fíjate en que Dios nunca se ofende por las preguntas de Job."],
    ["Ciento cincuenta oraciones y canciones: alegría, miedo, enojo, culpa y gratitud. Aquí aprendes que a Dios se le puede decir todo.","Lee al menos un verso en voz alta y hazlo tu oración de hoy."],
    ["Consejos breves sobre el trabajo, el dinero, las palabras, la familia y las amistades. Muchos se atribuyen a Salomón.","Son principios para vivir con sabiduría, no promesas automáticas. Elige uno solo por día."],
    ["El “Predicador” lo probó todo: placer, trabajo, riqueza. Y pregunta qué vale la pena de verdad.","Fíjate en la expresión “debajo del sol” y en cómo termina el libro."],
    ["Un poema de amor entre un hombre y una mujer. Muchos creyentes también han leído en él el amor de Dios por su pueblo.","Es poesía: disfruta las imágenes sin buscarle un mensaje secreto a cada una."],
    ["Isaías advierte a un pueblo que se alejó y anuncia consuelo y un Salvador. Tiene partes duras y otras de enorme esperanza.","Lee despacio el capítulo 40 y el 53."],
    ["El profeta que lloraba por su pueblo. Anuncia la caída de Jerusalén durante años, casi sin que lo escuchen. No está en orden de fechas.","Fíjate en la esperanza de los capítulos 29 al 31, en medio de tanto dolor."],
    ["Cinco poemas de duelo por Jerusalén destruida. La Biblia le hace lugar a la tristeza.","En el centro, en 3:22-23, aparece la esperanza: las misericordias de Dios son nuevas cada mañana."],
    ["Un sacerdote desterrado recibe visiones extrañas y representa sus mensajes con gestos. Habla de juicio y de volver a la vida.","No hace falta descifrar cada imagen. Fíjate en el corazón nuevo (capítulo 36) y en los huesos secos (37)."],
    ["Daniel y sus amigos viven en Babilonia sin negociar su fe. La primera mitad son historias; la segunda, visiones.","Fíjate en los hábitos de Daniel antes de que llegue el problema."],
    ["Oseas ama a una esposa infiel, y su historia muestra cómo Dios ama a su pueblo.","Fíjate en la ternura del capítulo 11."],
    ["Una plaga de langostas deja el campo vacío. Joel llama a volver a Dios y anuncia que su Espíritu será para todos.","Fíjate en 2:12-13: rasgar el corazón y no la ropa."],
    ["Un pastor de ovejas denuncia a los que se enriquecen aplastando al pobre y aun así van al templo.","Fíjate en lo que Dios dice sobre los negocios injustos, en el capítulo 8."],
    ["El libro más corto del Antiguo Testamento. Un mensaje contra Edom, que se alegró de la desgracia de su hermano.","Pregúntate cómo reaccionas cuando le va mal a alguien que te hizo daño."],
    ["Un profeta huye de su misión, acaba dentro de un gran pez y se enoja porque Dios perdona a sus enemigos.","Fíjate en la última pregunta del libro. Queda abierta para ti."],
    ["Miqueas habla contra los abusos de los poderosos y anuncia que de Belén saldrá un gobernante.","Aprende 6:8 de memoria: hacer justicia, amar misericordia y caminar con humildad."],
    ["Anuncia la caída de Nínive, la capital de un imperio cruel. Es la otra cara de la historia de Jonás.","Fíjate en 1:7: Dios como refugio en el día de la angustia."],
    ["Un profeta que le pregunta a Dios “¿hasta cuándo?” y espera la respuesta.","Lee 3:17-18: alegrarse en Dios aunque la higuera no florezca."],
    ["Advierte de un día de juicio y cierra con una promesa de alegría.","Fíjate en 3:17, donde Dios se goza y canta sobre su pueblo."],
    ["El pueblo arreglaba sus casas y dejaba el templo en ruinas. Hageo los invita a revisar sus prioridades.","En 1:6 habla de un jornal que cae en saco roto. ¿Te suena conocido?"],
    ["Visiones para animar a los que reconstruyen el templo, y anuncios sobre un rey humilde montado en un asno.","Fíjate en 4:6 y 4:10: no menospreciar los comienzos pequeños."],
    ["Una conversación entre Dios y un pueblo cansado que cumple sin ganas. Cierra el Antiguo Testamento.","Fíjate en las preguntas que hace el pueblo. ¿Hiciste alguna parecida?"],
    ["La vida de Jesús contada para mostrar que Él es el Rey prometido. Incluye el Sermón del Monte.","En los capítulos 5 al 7 elige una sola enseñanza para practicar esta semana."],
    ["El evangelio más corto y con más movimiento. Jesús sana, enseña y sirve, casi sin pausa.","Fíjate en a quién se acerca Jesús cuando los demás se apartan."],
    ["Lucas investiga y cuenta con detalle. Jesús se acerca a pobres, mujeres, enfermos y extranjeros.","Solo aquí están el buen samaritano (10) y el hijo pródigo (15). Léelos como si fuera la primera vez."],
    ["Juan escribe para que creas. Muestra a Jesús en conversaciones largas: con Nicodemo, con la samaritana, con Marta.","Fíjate en las veces que Jesús dice “Yo soy”."],
    ["Cómo un grupo asustado llega a compartir su fe por todo el mundo conocido. Pedro primero; después, Pablo.","Fíjate en cómo comparten lo que tienen y en qué hacen cuando los persiguen."],
    ["La carta más completa de Pablo: todos fallamos, Dios nos recibe por gracia y eso cambia la vida diaria.","Es densa: lee pocos párrafos a la vez. El capítulo 8 vale una pausa larga."],
    ["Pablo responde problemas de una iglesia dividida: peleas, orgullo, dudas sobre la resurrección.","Lee el capítulo 13 y cambia la palabra “caridad” por tu nombre. ¿Qué te falta?"],
    ["La carta más personal de Pablo. Habla de su dolor, de su debilidad y de dar con alegría.","Fíjate en 12:9: la gracia que basta cuando no alcanzan las fuerzas."],
    ["Una carta con carácter: no te ganas el amor de Dios cumpliendo reglas. Eres libre para amar.","Compara tu semana con la lista de 5:22-23."],
    ["Quién eres para Dios (capítulos 1 al 3) y cómo se vive eso en casa, en el trabajo y en la lucha (4 al 6).","Subraya cada vez que leas “en Cristo” o “en Él”."],
    ["Pablo escribe preso, y es su carta más alegre.","Fíjate en 4:6-7 y 4:11-13: el contentamiento se aprende."],
    ["Cristo está por encima de todo, y por eso no hace falta sumar reglas ni secretos.","Lee 3:12-14 como una lista de ropa para ponerte hoy."],
    ["Ánimo para una iglesia joven que sufre y extraña a los que ya murieron.","Los versos de 5:16-18 son cortos: apréndelos esta semana."],
    ["Aclara dudas sobre la venida del Señor y pide no dejar de trabajar ni de hacer el bien.","Fíjate en 3:13, para los días de cansancio."],
    ["Consejos a un líder joven sobre la iglesia, el carácter y el dinero.","En 6:6-10 mira qué dice exactamente: el problema es el amor al dinero."],
    ["Preso y cerca del final, Pablo anima a Timoteo a seguir.","Fíjate en 1:7 y en cómo resume su vida en 4:7."],
    ["Una carta breve sobre líderes confiables y sobre la gracia que enseña a vivir bien.","Lee 3:4-7: te recuerda por qué fuiste rescatado."],
    ["Una sola página. Pablo pide a Filemón que reciba a Onésimo, un esclavo que huyó, como a un hermano.","¿A quién podrías recibir de nuevo?"],
    ["Jesús es mayor que los ángeles, que Moisés y que los sacrificios antiguos. Escrita para creyentes que pensaban en rendirse.","El capítulo 11 repasa a personas que ya conociste en tu lectura."],
    ["Fe que se nota: en la lengua, en el trato al pobre, en la paciencia.","Empieza por 1:5: si te falta sabiduría, pídela. Como Salomón."],
    ["Esperanza para quienes sufren por hacer lo correcto.","Fíjate en 5:7: echar sobre Dios toda ansiedad."],
    ["Pedro se despide y advierte sobre los maestros falsos.","Fíjate en la escalera de 1:5-7. ¿En qué peldaño estás?"],
    ["Dios es luz y Dios es amor. Juan escribe para dar seguridad, no miedo.","Cuenta cuántas veces aparece la palabra “amor” en el capítulo 4."],
    ["Una nota breve: amar y cuidar la verdad van juntos.","Cabe en un minuto. Léela dos veces."],
    ["Un saludo a Gayo, un hombre hospitalario, y una advertencia sobre un líder orgulloso.","Piensa en alguien que te abrió su casa y agradécele."],
    ["Un llamado urgente a defender la fe frente a quienes se aprovechan de ella.","Los versos 24 y 25 son una hermosa bendición para cerrar el día."],
    ["Visiones llenas de símbolos, escritas para iglesias perseguidas. El mensaje de fondo es claro: Dios vence y hace nuevas todas las cosas.","No busques fechas ni te asustes con las imágenes. Lee el capítulo 21 y descansa ahí."]];
  var PREG = ["¿Qué frase se quedó contigo?","¿Qué te muestra esta lectura sobre cómo es Dios?","¿Hay algo aquí que puedas practicar hoy, aunque sea pequeño?","¿Qué no entendiste? Anótalo y sigue: muchas dudas se aclaran más adelante.","¿Con qué persona de la lectura te identificas?","¿Por qué puedes dar gracias después de leer esto?","¿A quién le haría bien escuchar uno de estos versos?"];

  var INI = [], n0 = 0;
  LIBROS.forEach(function(l){ INI.push(n0); n0 += l[1]; });
  Object.keys(PLANES).forEach(function(k){
    PLANES[k] = PLANES[k].split(';').map(function(d){
      var r = []; d.split(',').forEach(function(p){ var a = p.split('-'); for (var c = +a[0]; c <= +(a[1] || a[0]); c++) r.push(c); }); return r;
    });
  });
  function libroDe(c){ var l = 0; while (l < 65 && INI[l + 1] <= c) l++; return l; }
  function nombre(c){ var l = libroDe(c); return (l === 18 ? 'Salmo' : LIBROS[l][0]) + (LIBROS[l][1] > 1 ? '\u00a0' + (c - INI[l] + 1) : ''); }
  function minutos(l){ return Math.max(1, Math.round(l.reduce(function(a, c){ return a + PAL[c]; }, 0) / 170)); }
  // [0,1,2,929] vira "Génesis 1 a 3 · Mateo 1"
  function titulo(l){
    var r = [];
    l.forEach(function(c){ var u = r[r.length - 1]; if (u && u[1] === c - 1 && libroDe(c) === libroDe(u[0])) u[1] = c; else r.push([c, c]); });
    return r.map(function(x){ return nombre(x[0]) + (x[1] > x[0] ? (x[1] === x[0] + 1 ? '\u00a0y\u00a0' : '\u00a0a\u00a0') + (x[1] - INI[libroDe(x[1])] + 1) : ''); }).join(' · ');
  }

  M.BIBLIA = {LIBROS:LIBROS, GUIA:GUIA, PLANES:PLANES, titulo:titulo};
  M.INFO.biblia = {e:'📖', t:'La Biblia en 1 Año', s:'Tu lectura de cada día, con audio y una guía de los 66 libros', pago:'https://pay.hotmart.com/Y109310053K',
    d:['Un plan de 365 días: unos 11 minutos de lectura al día','La Biblia completa dentro de la app, para leer o escuchar','Una guía sencilla de los 66 libros, para entender lo que lees','Tus versículos guardados con tus notas','Si te atrasas, sigues desde donde quedaste']};
  ['biblia','bplan','lectura','leer','libros','libro','versos'].forEach(function(r){ M.RUTAS[r] = 'biblia'; });

  var crearAntes = M.crear;
  M.crear = function(x){
    var base = crearAntes(x), V = base.V, ACC = base.ACC, ENV = base.ENV, esc = x.esc;
    var TXT = {}, fallo = {}, voz = null, form = null, guarda = 'biblia-v1';
    function B(){ var e = x.E(); if (!e.biblia) e.biblia = {ini:'', plan:'mixto', leidos:{}, dias:{}, versos:[], letra:1}; return e.biblia; }
    function plan(){ return PLANES[B().plan] || PLANES.mixto; }
    function leido(c){ return !!B().leidos[c]; }
    function completo(d){ return plan()[d].every(leido); }
    function siguiente(){ var p = plan(); for (var d = 0; d < p.length; d++) if (!completo(d)) return d; return -1; }
    function dif(a, b){ return Math.round((x.fecha(b) - x.fecha(a)) / 864e5); }
    function mas(f, n){ var d = x.fecha(f); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); }
    function largo(f){ return x.fecha(f).toLocaleDateString('es', {day:'numeric', month:'long', year:'numeric'}); }
    function total(){ return Object.keys(B().leidos).length; }
    function plural(n, a, b){ return n + ' ' + (n === 1 ? a : b); }
    function tabs(a){ return '<div class="tabs t4">' + [['biblia','Hoy'],['bplan','Plan'],['libros','Libros'],['versos','Versículos']].map(function(t){ return '<button data-a="ir" data-v="' + t[0] + '" aria-pressed="' + (t[0] === a) + '">' + t[1] + '</button>'; }).join('') + '</div>'; }
    function avance(){ var n = total(), p = n / PAL.length * 100; return '<div class="barra" role="img" aria-label="' + n + ' de 1189 capítulos leídos"><i style="width:' + p + '%"></i></div><p class="suave chico">' + (n < PAL.length ? plural(n, 'capítulo leído', 'capítulos leídos') + ' de 1189' + (n ? ' · ' + (p < 1 ? 'menos de 1' : Math.floor(p)) + '%' : '') : 'Leíste los 1189 capítulos') + '</p>'; }
    function capitulos(d){ return '<ul class="lista">' + plan()[d].map(function(c){ return '<li><button class="item" data-a="ir" data-v="leer/' + c + '-' + d + '"><span class="marca' + (leido(c) ? ' si' : '') + '" aria-hidden="true">' + (leido(c) ? '✓' : '') + '</span><span class="tx"><b>' + nombre(c) + '</b></span><span class="suave chico">' + (leido(c) ? 'Leído' : minutos([c]) + ' min') + '</span></button></li>'; }).join('') + '</ul>'; }
    function abrirDia(d){ var c = plan()[d].find(function(k){ return !leido(k); }); return 'leer/' + (c === undefined ? plan()[d][0] : c) + '-' + d; }
    // livros que começam neste dia ganham a apresentação
    function nuevos(d){ return plan()[d].filter(function(c){ return INI[libroDe(c)] === c; }).map(function(c){ var l = libroDe(c); return '<section class="caja"><h2>Hoy empiezas: ' + LIBROS[l][0] + '</h2><p>' + GUIA[l][0] + '</p><p class="nota">' + GUIA[l][1] + '</p></section>'; }).join(''); }

    /* ---------- hoy ---------- */
    V.biblia = function(){
      var b = B();
      if (!b.ini) return ['La Biblia en 1 año', '<section class="hoy"><h2>Lee toda la Biblia en un año</h2><p>Unos 11 minutos al día. Puedes leer o escuchar, y empezar cualquier día del año.</p></section><p>¿Cómo quieres leerla?</p>' + eligePlan('') +
        '<p class="suave chico">Puedes cambiar de plan después sin perder lo que ya leíste.</p>', 'biblia', 'hoy'];
      var s = siguiente(), h = '', toca = dif(b.ini, x.hoy());
      if (s < 0) h = '<section class="hoy"><p style="font-size:2.4rem;line-height:1">🎉</p><h2>Leíste toda la Biblia</h2><p>Los 1189 capítulos. Gracias por llegar hasta aquí, un día a la vez.</p><button class="btn" data-a="bOtra">Empezar otro año</button></section>';
      else {
        var p = plan()[s], leidosHoy = p.filter(leido).length, adelante = s > toca;
        h = '<section class="hoy">' + (adelante ? '<p class="suave">Ya leíste lo de hoy</p><h2>Vas al día</h2><p>Descansa, o adelanta la próxima lectura: ' + titulo(p) + '.</p><button class="btn" data-a="ir" data-v="' + abrirDia(s) + '">Leer el día ' + (s + 1) + '</button>'
          : '<p class="suave">Día ' + (s + 1) + ' de 365 · unos ' + plural(minutos(p.filter(function(c){ return !leido(c); })), 'minuto', 'minutos') + '</p><h2>' + titulo(p) + '</h2><button class="btn" data-a="ir" data-v="' + abrirDia(s) + '">' + (leidosHoy ? 'Seguir leyendo' : 'Empezar a leer') + '</button>') + '</section>';
        if (toca > s) h += '<section class="caja"><h2>Te esperan ' + plural(toca - s, 'día', 'días') + '</h2><p>No tienes que leer todo hoy. Mueve tu calendario y sigue desde donde quedaste. Terminarías el ' + largo(mas(x.hoy(), 364 - s)) + '.</p><button class="btn sec" data-a="bMover">Seguir desde aquí</button></section>';
        h += '<section class="caja"><h2>' + (adelante ? 'Próxima lectura' : 'Lectura de hoy') + '</h2>' + capitulos(s) + '</section>' + nuevos(s) + '<section class="caja"><h2>Para pensar</h2><p>' + PREG[s % PREG.length] + '</p></section>';
      }
      var dias = []; for (var i = 6; i >= 0; i--) dias.push(mas(x.hoy(), -i));
      h += '<section class="caja"><h2>Tu avance</h2>' + avance() + '<div class="semana7">' + dias.map(function(f){ return '<div><i' + (b.dias[f] ? ' class="si"' : '') + '>' + (b.dias[f] ? '✓' : '') + '</i><small>' + x.fecha(f).toLocaleDateString('es', {weekday:'short'}).slice(0,3) + '</small></div>'; }).join('') + '</div></section>';
      return ['La Biblia en 1 año', tabs('biblia') + h + x.compartir('biblia'), 'biblia', 'hoy'];
    };
    function eligePlan(act){
      return '<div class="ops">' + [['mixto','🌿','Un poco de todo','Cada día, algo del Antiguo Testamento y algo del Nuevo, o un salmo o proverbio. Recomendado si es tu primera vez.'],['orden','📜','De principio a fin','Desde Génesis hasta Apocalipsis, en el orden de tu Biblia.']].map(function(p){
        return '<button data-a="bPlan" data-v="' + p[0] + '"' + (act ? ' aria-pressed="' + (act === p[0]) + '"' : '') + '><span>' + p[1] + '</span><div><b>' + p[2] + '</b><p class="suave chico" style="font-weight:400">' + p[3] + '</p></div></button>'; }).join('') + '</div>';
    }
    ACC.bPlan = function(v){ var b = B(), cambio = b.ini && b.plan !== v; b.plan = v; if (!b.ini) b.ini = x.hoy(); if (cambio) ajustar(); x.guardar(); x.ir('biblia'); x.decir(cambio ? 'Plan cambiado. Lo que leíste sigue marcado.' : 'Hoy es tu día 1'); };
    function ajustar(){ var s = siguiente(); if (s >= 0) B().ini = mas(x.hoy(), -s); }
    ACC.bMover = function(){ ajustar(); x.guardar(); x.pintar(); x.decir('Listo. Hoy es tu día ' + (siguiente() + 1)); };
    ACC.bOtra = function(){ x.confirmar('¿Empezar otro año?', 'Se borran las marcas de lectura. Tus versículos y notas se quedan.', 'Sí, empezar', function(){ var b = B(); b.leidos = {}; b.dias = {}; b.ini = x.hoy(); x.guardar(); x.ir('biblia'); x.pintar(); }); };

    /* ---------- plan ---------- */
    V.bplan = function(){
      var b = B(); if (!b.ini) return V.biblia();
      var s = siguiente(), p = plan(), h = '';
      for (var a = 0; a < 12; a++) {
        var de = a * 30, hasta = a === 11 ? 365 : de + 30, ok = 0, filas = '';
        for (var d = de; d < hasta; d++) { var c = completo(d); if (c) ok++; filas += '<button class="dia' + (c ? ' si' : d === s ? ' ya' : '') + '" style="margin-top:0" data-a="ir" data-v="lectura/' + d + '"><span class="n">' + (c ? '✓' : d + 1) + '</span><b>' + titulo(p[d]) + '</b></button>'; }
        h += '<details class="caja"' + (s >= de && s < hasta ? ' open' : '') + '><summary><b>Días ' + (de + 1) + ' a ' + hasta + '</b><span class="suave chico">' + ok + ' de ' + (hasta - de) + '</span></summary>' + filas + '</details>';
      }
      return ['La Biblia en 1 año', tabs('bplan') + '<section class="caja"><p>Empezaste el ' + largo(b.ini) + (s < 0 ? '.' : '. A este ritmo terminas el ' + largo(mas(b.ini, 364)) + '.') + '</p>' + avance() + '</section>' + h +
        '<section class="caja"><h2>Cambiar de plan</h2>' + eligePlan(b.plan) + '</section>' +
        ('caches' in window ? '<section class="caja"><h2>Leer sin internet</h2>' + (leerLocal() ? '<p class="nota">La Biblia completa está guardada en este teléfono.</p>' : '<p class="suave">Guarda la Biblia completa en este teléfono. Son unos 4 MB: mejor con wifi.</p><button class="btn sec" data-a="bBajar">Guardar en mi teléfono</button>') + '</section>' : ''), 'biblia', 'hoy'];
    };
    function leerLocal(){ try { return localStorage.getItem('biblia_guardada') === guarda; } catch(e){ return false; } }
    ACC.bBajar = async function(_, bt){
      bt.disabled = true;
      try {
        var ca = await caches.open(guarda), cola = LIBROS.map(function(_, i){ return 'biblia/' + (i + 1) + '.json'; }), hechos = 0;
        await Promise.all([0,1,2,3].map(async function(){ while (cola.length) { var u = cola.shift(); if (!await ca.match(u)) await ca.add(u); hechos++; bt.textContent = 'Guardando… ' + hechos + ' de 66 libros'; } }));
        localStorage.setItem('biblia_guardada', guarda); x.decir('Lista para leer sin internet'); if (bt.isConnected) x.pintar();
      } catch(e){ bt.disabled = false; bt.textContent = 'Guardar en mi teléfono'; x.decir('No se pudo guardar todo. Revisa tu internet y toca otra vez.'); }
    };
    V.lectura = function(a){
      var d = +a, p = plan()[d]; if (a === '' || !p || !B().ini) return V.bplan();
      return ['Día ' + (d + 1) + ' de 365', '<section class="hoy"><p class="suave">Unos ' + plural(minutos(p), 'minuto', 'minutos') + '</p><h2>' + titulo(p) + '</h2><button class="btn" data-a="ir" data-v="' + abrirDia(d) + '">' + (completo(d) ? 'Leer de nuevo' : 'Leer') + '</button></section><section class="caja">' + capitulos(d) + '</section>' + nuevos(d) + '<section class="caja"><h2>Para pensar</h2><p>' + PREG[d % PREG.length] + '</p></section>', 'biblia', 'bplan'];
    };

    /* ---------- libros ---------- */
    V.libros = function(){
      var g = function(t, a, z){ var h = ''; for (var l = a; l <= z; l++) { var n = 0; for (var c = 0; c < LIBROS[l][1]; c++) if (leido(INI[l] + c)) n++;
        h += '<li><button class="item" data-a="ir" data-v="libro/' + (l + 1) + '"><span class="tx"><b>' + LIBROS[l][0] + '</b></span><span class="suave chico">' + (n === LIBROS[l][1] ? 'Completo ✓' : n ? n + ' de ' + LIBROS[l][1] : plural(LIBROS[l][1], 'capítulo', 'capítulos')) + '</span></button></li>'; } return '<section class="caja"><h2>' + t + '</h2><ul class="lista">' + h + '</ul></section>'; };
      return ['La Biblia en 1 año', tabs('libros') + '<p class="suave">Toca un libro para ver su guía y sus capítulos.</p>' + g('Antiguo Testamento', 0, 38) + g('Nuevo Testamento', 39, 65), 'biblia', 'hoy'];
    };
    V.libro = function(a){
      var l = +a - 1; if (!LIBROS[l]) return V.libros();
      var h = ''; for (var c = 0; c < LIBROS[l][1]; c++) h += '<button data-a="ir" data-v="leer/' + (INI[l] + c) + '"' + (leido(INI[l] + c) ? ' class="si" aria-label="Capítulo ' + (c + 1) + ', leído"' : ' aria-label="Capítulo ' + (c + 1) + '"') + '>' + (c + 1) + '</button>';
      return [LIBROS[l][0], '<section class="caja"><h2>De qué trata</h2><p>' + GUIA[l][0] + '</p></section><section class="caja"><h2>Para leerlo mejor</h2><p>' + GUIA[l][1] + '</p></section><section class="caja"><h2>Capítulos</h2><div class="caps">' + h + '</div></section>', 'biblia', 'libros'];
    };

    /* ---------- lector ---------- */
    function traer(l){
      if (TXT[l] || fallo[l] === 'va') return;
      fallo[l] = 'va';
      fetch('biblia/' + (l + 1) + '.json').then(function(r){ if (!r.ok) throw 0; return r.json(); }).then(function(j){ TXT[l] = j; delete fallo[l]; }, function(){ fallo[l] = 'mal'; }).then(function(){
        var r = location.hash.slice(1).split('/'); if (r[0] === 'leer' && libroDe(parseInt(r[1], 10)) === l) x.pintar();
      });
    }
    function busca(k){ return B().versos.find(function(v){ return v.k === k; }); }
    V.leer = function(a){
      var p = a.split('-'), c = parseInt(p[0], 10), d = p[1] === undefined || !plan()[+p[1]] ? -1 : +p[1];
      callar();
      if (!(c >= 0 && c < PAL.length)) return V.libros();
      var l = libroDe(c), n = c - INI[l], t = TXT[l], vuelve = d < 0 ? 'libro/' + (l + 1) : 'lectura/' + d, h;
      if (!t && fallo[l] === 'mal') h = '<section class="caja"><h2>No pudimos abrir este capítulo</h2><p class="suave">Revisa tu internet e intenta de nuevo.</p><button class="btn" data-a="bReintentar" data-v="' + l + '">Intentar de nuevo</button></section>';
      else if (!t) { traer(l); h = '<p class="cargando" style="padding-top:20vh">Abriendo ' + nombre(c) + '…</p>'; }
      else {
        h = '<div class="barral">' + ('speechSynthesis' in window ? '<button class="btn sec" data-a="bVoz" id="bvoz">🔊 Escuchar</button>' : '<span></span>') + '<button class="btn sec" data-a="bLetra" aria-label="Cambiar el tamaño de la letra">Aa</button></div>' +
          '<div class="texto l' + B().letra + '">' + t[n].map(function(v, i){ return '<button class="vs' + (busca(c + ':' + (i + 1)) ? ' g' : '') + '" data-a="bVerso" data-v="' + c + ':' + (i + 1) + '"><sup>' + (i + 1) + '</sup> ' + esc(v) + '</button>'; }).join('') + '</div>' +
          '<p class="suave chico">Toca un versículo para guardarlo, copiarlo o compartirlo. Reina-Valera 1909.</p>' +
          (leido(c) ? '<p class="nota">Ya leíste este capítulo.</p>' + (sigue(c, d) >= 0 ? '<button class="btn" data-a="ir" data-v="' + irA(sigue(c, d), d) + '">Seguir: ' + nombre(sigue(c, d)) + '</button>' : '') + '<button class="link" data-a="bQuitar" data-v="' + c + '">Marcar como no leído</button>'
            : '<button class="btn" data-a="bLeido" data-v="' + a + '">Terminé este capítulo</button>');
      }
      return [nombre(c), h, 'biblia', vuelve];
    };
    function irA(c, d){ return 'leer/' + c + (d < 0 ? '' : '-' + d); }
    function sigue(c, d){ if (d < 0) return c + 1 < PAL.length ? c + 1 : -1; var l = plan()[d].filter(function(k){ return k !== c && !leido(k); }); return l.length ? l[0] : -1; }
    ACC.bReintentar = function(l){ delete fallo[l]; x.pintar(); };
    ACC.bLetra = function(){ B().letra = (B().letra + 1) % 3; x.guardar(); x.pintar(); };
    ACC.bQuitar = function(c){ delete B().leidos[c]; x.guardar(); x.pintar(); };
    ACC.bLeido = function(a){
      var p = a.split('-'), c = +p[0], d = p[1] === undefined ? -1 : +p[1], b = B();
      if (!b.ini) b.ini = x.hoy();
      b.leidos[c] = 1; b.dias[x.hoy()] = 1; x.guardar();
      var s = sigue(c, d), l = libroDe(c), fin = true; for (var i = 0; i < LIBROS[l][1]; i++) if (!leido(INI[l] + i)) fin = false;
      if (d >= 0 && s < 0) { x.decir(fin ? '¡Completaste ' + LIBROS[l][0] + '!' : 'Día ' + (d + 1) + ' completado'); return x.ir('biblia'); }
      x.decir(fin ? '¡Completaste ' + LIBROS[l][0] + '!' : 'Capítulo leído'); x.ir(s < 0 ? 'libros' : irA(s, d));
    };

    /* voz do próprio aparelho */
    function callar(){
      if (voz) { voz = null; speechSynthesis.cancel(); }
    }
    function vozES(){ var l = speechSynthesis.getVoices(); return ['es-US','es-MX','es-419'].map(function(k){ return l.find(function(v){ return v.lang.replace('_','-') === k; }); }).filter(Boolean)[0] || l.find(function(v){ return /^es/i.test(v.lang); }); }
    function hablar(desde){
      callar();
      var vs = [].slice.call(document.querySelectorAll('.vs')), bt = document.getElementById('bvoz'), i = desde || 0, yo = voz = {};
      if (!vs.length || !bt) return;
      bt.textContent = '⏸ Parar';
      var fin = function(m){ if (voz === yo) voz = null; vs.forEach(function(e){ e.classList.remove('oye'); }); bt.textContent = '🔊 Escuchar'; if (m) x.decir(m); };
      (function otro(){
        if (voz !== yo) return fin();
        if (!bt.isConnected) return callar();
        vs.forEach(function(e, k){ e.classList.toggle('oye', k === i); });
        if (i >= vs.length) return fin();
        vs[i].scrollIntoView({block:'center', behavior:'smooth'});
        var u = new SpeechSynthesisUtterance(vs[i].textContent.replace(/^\d+\s*/, '')), v = vozES();
        u.lang = v ? v.lang : 'es-MX'; if (v) u.voice = v; u.rate = .95;
        u.onend = function(){ i++; otro(); };
        u.onerror = function(){ if (voz === yo) fin('Tu teléfono no pudo leer en voz alta. Revisa que tenga una voz en español.'); };
        yo.u = u; speechSynthesis.speak(u);
      })();
    }
    ACC.bVoz = function(_, bt){ if (voz) { callar(); bt.textContent = '🔊 Escuchar'; document.querySelectorAll('.oye').forEach(function(e){ e.classList.remove('oye'); }); } else { hablar(0); x.decir('Deja la pantalla encendida para seguir escuchando'); } };
    ACC.bDesde = function(){ var i = +form.k.split(':')[1] - 1; document.getElementById('hoja').close(); hablar(i); };
    window.addEventListener('hashchange', callar);

    /* ---------- versículos ---------- */
    function cita(k){ var p = k.split(':'); return nombre(+p[0]) + ':' + p[1]; }
    ACC.bVerso = function(k){
      var g = busca(k), p = k.split(':'), t = g ? g.t : TXT[libroDe(+p[0])][+p[0] - INI[libroDe(+p[0])]][+p[1] - 1];
      form = {k:k, t:t, r:LIBROS[libroDe(+p[0])][1] > 1 ? cita(k) : LIBROS[libroDe(+p[0])][0] + ' 1:' + p[1]};
      x.hoja(form.r, '<p class="verso">' + esc(t) + '</p><form data-f="bVerso"><label class="c">Mi nota (opcional)<textarea class="in" name="t" rows="3" maxlength="500">' + esc(g ? g.n : '') + '</textarea></label><p class="err" role="alert"></p><button class="btn">' + (g ? 'Guardar nota' : 'Guardar versículo') + '</button></form>' +
        '<div class="dos"><button class="btn sec" data-a="bCopiar">Copiar</button><a class="btn sec" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent('“' + t + '”\n' + form.r) + '">Enviar por WhatsApp</a></div>' +
        (document.getElementById('bvoz') ? '<button class="link" data-a="bDesde">Escuchar desde aquí</button>' : '') + (g ? '<button class="link" data-a="bBorrar" data-v="' + k + '">Quitar de mis versículos</button>' : ''));
    };
    ENV.bVerso = function(f){ var b = B(), g = busca(form.k), n = f.t.value.trim(); if (g) g.n = n; else b.versos.push({k:form.k, t:form.t, r:form.r, n:n, f:x.hoy()}); x.listo('Versículo guardado'); };
    ACC.bBorrar = function(k){ var b = B(), g = busca(k), si = function(){ b.versos = b.versos.filter(function(v){ return v.k !== k; }); x.listo('Versículo quitado'); }; if (g && g.n) x.confirmar('¿Quitar este versículo?', 'También se borra tu nota. No se puede deshacer.', 'Sí, quitar', si); else si(); };
    ACC.bCopiar = async function(){ try { await navigator.clipboard.writeText('“' + form.t + '”\n' + form.r); x.decir('Versículo copiado'); } catch(e){ x.decir('No se pudo copiar'); } };
    V.versos = function(){
      var l = B().versos.slice().reverse();
      return ['La Biblia en 1 año', tabs('versos') + (l.length ? '<section class="caja"><h2>Mis versículos</h2><ul class="lista">' + l.map(function(v){ return '<li class="nota-d"><p class="verso">' + esc(v.t) + '</p><p class="suave">' + esc(v.r) + '</p>' + (v.n ? '<p class="msg">' + esc(v.n) + '</p>' : '') + '<div class="fila"><button class="link" data-a="bVerso" data-v="' + v.k + '">Nota y compartir</button><button class="link" data-a="ir" data-v="leer/' + v.k.split(':')[0] + '">Leer el capítulo</button></div></li>'; }).join('') + '</ul></section>'
        : '<section class="caja"><h2>Aún no guardaste versículos</h2><p class="suave">Mientras lees, toca el versículo que te hable. Aquí lo encuentras cuando lo necesites.</p></section>') + '<p class="suave chico">Solo tú ves tus versículos y notas al entrar con tu cuenta.</p>', 'biblia', 'hoy'];
    };
    return base;
  };
})();
