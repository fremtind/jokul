import { TestHelper } from "utils/playwright/TestHelper.mjs";
import { test } from "utils/playwright/base.mjs";

let helper: TestHelper;

test.beforeEach(async ({ page }, workerInfo) => {
    helper = new TestHelper({
        page,
        package: "input-group",
        projectName: workerInfo.project.name,
    });
    await helper.init();
});

test.afterEach(async () => {
    helper.close();
});

test("renders correctly", async () => {
    await helper.open();

    await helper.checkProp("bool-prop-med-tooltip");

    await helper.snapshots({ focusElement: ".jkl-text-input__input" });
});

test("renders support label correctly", async () => {
    await helper.open();

    // SupportLabelExample er det andre DevExample-et i development/Example.tsx
    await helper.snapshots({ exampleIndex: 1 });
});

test("axe", async ({ axe }) => {
    await helper.open();

    await helper.checkProp("bool-prop-med-tooltip");

    await axe();
});
