import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Angular2SmartTableModule, LocalDataSource } from 'angular2-smart-table';
import { NbEvaIconsModule } from '@nebular/eva-icons';
import {
  NbAccordionModule,
  NbAutocompleteModule,
  NbButtonModule,
  NbCardModule,
  NbCheckboxModule,
  NbIconModule,
  NbInputModule,
  NbRadioModule,
  NbSelectModule,
  NbTabsetModule,
  NbTagModule,
  NbToggleModule,
} from '@nebular/theme';
import { ToggleColumnComponent } from './custom-column/toggle.component';
import { ButtonColumnComponent } from './custom-column/button.component';
import { StatusColumnComponent } from './custom-column/status.component';
import { CheckboxColumnComponent } from './custom-column/checkbox.component';
import { RadioColumnComponent } from './custom-column/radio.component';
import { TagColumnComponent } from './custom-column/tag.component';

interface GroupRow {
  name: string;
  col01: string;
  col02: string;
  col03: string;
  col04: string;
  col05: string;
  showSubRow: boolean;
  sub: SubRow[];
}
interface SubRow {
  name: string;
  col01: string;
  col02: string;
  col03: string;
  col04: string;
  col05: string;
  showChild: boolean;
  child: ChildRow[];
}
interface ChildRow {
  col01: string;
  col02: string;
  col03: number;
  col04: number;
}
interface CRUDGroupRow {
  name: string;
  showSubRow: boolean;
  sub: CRUDSubRow[];
}
interface CRUDSubRow {
  name: string;
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
}

@Component({
  selector: 'app-page-table',
  standalone: true,
  imports: [
    CommonModule,
    Angular2SmartTableModule,
    NbButtonModule,
    NbCardModule,
    NbInputModule,
    NbTabsetModule,
    NbEvaIconsModule,
    NbIconModule,
    NbSelectModule,
    NbRadioModule,
    NbCheckboxModule,
    NbTagModule,
    NbAutocompleteModule,
    NbAccordionModule,
    NbToggleModule,
  ],
  templateUrl: './table-element.component.html',
  styleUrls: ['./table-element.component.scss'],
})
export class TableElementComponent implements OnInit {
  isOpen = false;
  isOpen2 = false;

  isAllSelected: boolean = false;
  isIndeterminate: boolean = false;

  basicTable: any = {
    actions: false,
    columns: {
      column01: {
        title: '欄位標題',
      },
      column02: {
        title: '欄位文字置中',
        type: 'html',
        class: 'text_center',
        valuePrepareFunction: (value: any, row: any, cell: any) => {
          return `<p class="text_center">` + value + `</p>`;
        },
      },
      column03: {
        title: '欄位文字靠右',
        type: 'html',
        class: 'text_right',
        valuePrepareFunction: (value: any, row: any, cell: any) => {
          return `<p class="text_right">` + value + `</p>`;
        },
      },
      // toggle欄位（補上空函式）
      toggle: {
        title: '啟用',
        type: 'custom',
        width: '3rem',
        class: 'center',
        sort: false,
        filter: false,
        renderComponent: ToggleColumnComponent,
        componentInitFunction: () => { },
      },
      // 狀態欄位（補上空函式）
      status: {
        title: '狀態',
        type: 'custom',
        width: '3rem',
        class: 'center',
        sort: false,
        filter: false,
        renderComponent: StatusColumnComponent,
        componentInitFunction: () => { },
        valuePrepareFunction: (value: any, row: any, cell: any) => {
          return value;
        },
      },
      view: {
        title: '檢視',
        type: 'custom',
        width: '3rem',
        class: 'center',
        sort: false,
        filter: false,
        renderComponent: ButtonColumnComponent,
        componentInitFunction: (instance: ButtonColumnComponent, row: any) => {
          instance.buttonStatus = 'info';
          instance.buttonIcon = 'maximize-outline';
        },
      },
      edit: {
        title: '編輯',
        type: 'custom',
        width: '3rem',
        class: 'center',
        sort: false,
        filter: false,
        renderComponent: ButtonColumnComponent,
        componentInitFunction: (instance: ButtonColumnComponent, row: any) => {
          instance.buttonStatus = 'primary';
          instance.buttonIcon = 'edit-outline';
        },
      },
      delete: {
        title: '刪除',
        type: 'custom',
        width: '3rem',
        class: 'center',
        sort: false,
        filter: false,
        renderComponent: ButtonColumnComponent,
        componentInitFunction: (instance: ButtonColumnComponent, row: any) => {
          instance.buttonStatus = 'danger';
          instance.buttonIcon = 'trash-2-outline';
        },
      },
      share: {
        title: '分享',
        type: 'custom',
        width: '3rem',
        class: 'center',
        sort: false,
        filter: false,
        renderComponent: ButtonColumnComponent,
        componentInitFunction: (instance: ButtonColumnComponent, row: any) => {
          instance.buttonStatus = 'info';
          instance.buttonIcon = 'share-outline';
        },
      },
      setting: {
        title: '設定',
        type: 'custom',
        width: '3rem',
        class: 'center',
        sort: false,
        filter: false,
        renderComponent: ButtonColumnComponent,
        componentInitFunction: (instance: ButtonColumnComponent, row: any) => {
          instance.buttonStatus = 'primary';
          instance.buttonIcon = 'settings-outline';
        },
      },
      attach: {
        title: '附件',
        type: 'custom',
        width: '3rem',
        class: 'center',
        sort: false,
        filter: false,
        renderComponent: ButtonColumnComponent,
        componentInitFunction: (instance: ButtonColumnComponent, row: any) => {
          instance.buttonStatus = 'success';
          instance.buttonIcon = 'attach-outline';
        },
      },
      info: {
        title: '訊息',
        type: 'custom',
        width: '3rem',
        class: 'center',
        sort: false,
        filter: false,
        renderComponent: ButtonColumnComponent,
        componentInitFunction: (instance: ButtonColumnComponent, row: any) => {
          instance.buttonStatus = 'info';
          instance.buttonIcon = 'share-outline';
        },
      },
      upload: {
        title: '上傳',
        type: 'custom',
        width: '3rem',
        class: 'center',
        sort: false,
        filter: false,
        renderComponent: ButtonColumnComponent,
        componentInitFunction: (instance: ButtonColumnComponent, row: any) => {
          instance.buttonStatus = 'success';
          instance.buttonIcon = 'cloud-upload-outline';
        },
      },
      download: {
        title: '下載',
        type: 'custom',
        width: '3rem',
        class: 'center',
        sort: false,
        filter: false,
        renderComponent: ButtonColumnComponent,
        componentInitFunction: (instance: ButtonColumnComponent, row: any) => {
          instance.buttonStatus = 'success';
          instance.buttonIcon = 'cloud-download-outline';
        },
      },
    },
    noDataMessage: '查無資料',
  };

  basicdata = new LocalDataSource([
    { status: true, column01: '內容文字', column02: '內容文字', column03: '內容文字' },
    { status: true, column01: '內容文字', column02: '內容文字', column03: '內容文字' },
    { status: false, column01: '內容文字', column02: '內容文字', column03: '內容文字' },
  ]);
  basicTable2: any = {
    actions: {
      columnTitle: '操作',
      add: false,
      edit: true,
      delete: true,
    },
    edit: {
      editButtonContent: '<i class="actionIcon edit"></i>',
      saveButtonContent: '<i class="actionIcon save"></i>',
      cancelButtonContent: '<i class="actionIcon cancel"></i>',
    },
    delete: {
      deleteButtonContent: '<i class="actionIcon delete"></i>',
      cancelButtonContent: '<i class="actionIcon cancel"></i>',
    },
    columns: {
      column01: {
        title: '欄位標題',
      },
      column02: {
        title: '欄位文字置中',
        type: 'html',
        class: 'textAlign_Center',
        valuePrepareFunction: (cell: string, row: any) => {
          return `<p class="textAlign_Center">` + cell + `</p>`;
        },
      },
      column03: {
        title: '欄位標題',
      },
    },
    noDataMessage: '查無資料',
  };

  basicdata2 = new LocalDataSource(
    Array.from({ length: 17 }, () => ({
      column01: '內容文字',
      column02: '內容文字',
      column03: '內容文字',
    }))
  );

  basicTable3: any = {
    actions: false,
    hideSubHeader: true,
    columns: {
      isChecked: {
        title: '',
        type: 'custom',
        width: '3rem',
        sort: false,
        filter: false,
        renderComponent: CheckboxColumnComponent,
        componentInitFunction: () => { },
        valuePrepareFunction: (value: any, row: any, cell: any) => {
          return value;
        },
      },
      radio: {
        title: '選擇',
        type: 'custom',
        width: '3rem',
        sort: false,
        filter: false,
        renderComponent: RadioColumnComponent,
        componentInitFunction: () => { },
      },
      column01: {
        title: '欄位標題',
      },
      tag: {
        title: '標籤欄位',
        type: 'custom',
        renderComponent: TagColumnComponent,
        componentInitFunction: () => { },
      },
    },
    noDataMessage: '查無資料',
  };

  basicdata3 = new LocalDataSource([
    { isChecked: true, column01: '內容文字1' },
    { isChecked: true, column01: '內容文字2' },
    { isChecked: false, column01: '內容文字3' },
  ]);

  basicTable4: any = {
    actions: false,
    hideSubHeader: true,
    columns: {
      column01: {
        title: '欄位標題',
        class: 'min_w250',
      },
      create: {
        title: '新增',
        type: 'custom',
        class: 'center',
        sort: false,
        filter: false,
        renderComponent: CheckboxColumnComponent,
        componentInitFunction: () => { },
        valuePrepareFunction: (value: any, row: any, cell: any) => {
          return value;
        },
      },
      read: {
        title: '檢視',
        type: 'custom',
        class: 'center',
        sort: false,
        filter: false,
        renderComponent: CheckboxColumnComponent,
        componentInitFunction: () => { },
      },
      update: {
        title: '編輯',
        type: 'custom',
        class: 'center',
        sort: false,
        filter: false,
        renderComponent: CheckboxColumnComponent,
        componentInitFunction: () => { },
      },
      delete: {
        title: '刪除',
        type: 'custom',
        class: 'center',
        sort: false,
        filter: false,
        renderComponent: CheckboxColumnComponent,
        componentInitFunction: () => { },
      },
    },
    noDataMessage: '查無資料',
  };

  basicdata4 = new LocalDataSource([
    { column01: '內容文字', create: true, read: true, update: true, delete: true },
    { column01: '內容文字', create: false, read: true, update: true, delete: true },
    { column01: '內容文字', create: false, read: true, update: false, delete: true },
    { column01: '內容文字', create: false, read: true, update: false, delete: true },
  ]);

  treeTable: GroupRow[] = [
    {
      name: '群組名稱',
      col01: '內容文字',
      col02: '內容文字',
      col03: '內容文字',
      col04: '內容文字',
      col05: '內容文字',
      showSubRow: false,
      sub: [
        {
          name: '子群組名稱',
          col01: '內容文字',
          col02: '內容文字',
          col03: '內容文字',
          col04: '內容文字',
          col05: '內容文字',
          showChild: false,
          child: [{ col01: '內容文字', col02: '內容文字', col03: 100, col04: 1000 }],
        },
        {
          name: '子群組名稱',
          col01: '內容文字',
          col02: '內容文字',
          col03: '內容文字',
          col04: '內容文字',
          col05: '內容文字',
          showChild: false,
          child: [{ col01: '內容文字', col02: '內容文字', col03: 100, col04: 1000 }],
        },
      ],
    },
    {
      name: '群組名稱',
      col01: '內容文字',
      col02: '內容文字',
      col03: '內容文字',
      col04: '內容文字',
      col05: '內容文字',
      showSubRow: false,
      sub: [
        {
          name: '子群組名稱',
          col01: '內容文字',
          col02: '內容文字',
          col03: '內容文字',
          col04: '內容文字',
          col05: '內容文字',
          showChild: false,
          child: [{ col01: '內容文字', col02: '內容文字', col03: 100, col04: 1000 }],
        },
        {
          name: '子群組名稱',
          col01: '內容文字',
          col02: '內容文字',
          col03: '內容文字',
          col04: '內容文字',
          col05: '內容文字',
          showChild: false,
          child: [],
        },
      ],
    },
    {
      name: '群組名稱',
      col01: '內容文字',
      col02: '內容文字',
      col03: '內容文字',
      col04: '內容文字',
      col05: '內容文字',
      showSubRow: false,
      sub: [
        {
          name: '子群組名稱',
          col01: '內容文字',
          col02: '內容文字',
          col03: '內容文字',
          col04: '內容文字',
          col05: '內容文字',
          showChild: false,
          child: [],
        },
      ],
    },
  ];

  department: CRUDGroupRow[] = [
    {
      name: '視覺設計部門',
      showSubRow: false,
      sub: [
        { name: '設計總監', create: true, read: true, update: true, delete: true },
        { name: '設計副理', create: true, read: true, update: true, delete: true },
        { name: '資深設計師', create: true, read: true, update: true, delete: false },
        { name: '設計師', create: false, read: true, update: false, delete: false },
        { name: '設計助理', create: false, read: true, update: false, delete: false },
      ],
    },
    {
      name: '專案辦公室',
      showSubRow: false,
      sub: [
        { name: '專案長', create: true, read: true, update: true, delete: true },
        { name: '專案經理', create: true, read: true, update: true, delete: true },
        { name: '產品經理', create: true, read: true, update: true, delete: true },
      ],
    },
  ];

  ngOnInit(): void { }

  toggleShowSubRow(groupRow: GroupRow): void {
    groupRow.showSubRow = !groupRow.showSubRow;
    if (!groupRow.showSubRow) {
      for (const subRow of groupRow.sub) {
        subRow.showChild = false;
      }
    }
  }

  toggleShowChild(subRow: SubRow): void {
    subRow.showChild = !subRow.showChild;
  }

  toggleShowPosition(groupRow: CRUDGroupRow): void {
    groupRow.showSubRow = !groupRow.showSubRow;
  }

  trackByIndex(index: number): number {
    return index;
  }
}