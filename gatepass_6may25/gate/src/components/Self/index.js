import { addModule, addMenuItem, addSubMenu } from "main_app/self";

addModule("gate", "Gate");
addMenuItem("gate", "transactions", "");
addSubMenu("gate", "transactions", "Visitor Gate Pass", "/gate/visitor");

