import { Test } from '@nestjs/testing';
import { beforeEach,describe,expect, it, jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { PrismaService } from '../prisma/prisma.service';

describe('TasksService', () => {
  let service: TasksService;

  const prismaMock = {
    task: { 
      findUnique: jest.fn<(...args:unknown[])=>Promise<unknown|null>>(), 
      delete: jest.fn<(...args:unknown[])=>Promise<unknown|null>>(), 
      findMany: jest.fn<(...args:unknown[])=>Promise<unknown|null>>() }
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [TasksService, { provide: PrismaService, useValue: prismaMock }]
    }).compile();

    service = module.get(TasksService);
    jest.clearAllMocks();
  });

  // TODO tes NotFound (Bagian B): lengkapi tes ini berdasarkan kerangka TP-2 dan jawaban TP Anda,
  // sehingga tes ini memverifikasi findOne melempar NotFoundException saat task tidak ditemukan.
  it('findOne melempar NotFoundException jika task tidak ditemukan', async () => {
    prismaMock.task.findUnique.mockResolvedValue(null);

    await expect(service.findOne('missing')).rejects.toThrow(NotFoundException);
  });

  // TODO tes AAA (Bagian B): tambahkan di sini dua tes dengan pola Arrange, Act, Assert
  // (findOne mengembalikan task jika ditemukan, dan remove memanggil delete untuk id yang ada)
  // sesuai instruksi Jurnal Bagian B.
  it('findOne mengembalikan task jika ditemukan', async () => {
    prismaMock.task.findUnique.mockResolvedValue({
      id: '1',
      title:"Belajar"
    });

    const result = await service.findOne('1');

    expect(result.title).toBe('Belajar');

    expect(prismaMock.task.findUnique).toHaveBeenCalledWith({
      where: {
        id: '1'
      }
    });

   
  });

  it('remove memanggil delete untuk id yang ada', async() => {
    prismaMock.task.findUnique.mockResolvedValue({id : '1'});
    prismaMock.task.delete.mockRejectedValue({id: '1'})
    await service.remove('1');

    expect(prismaMock.task.delete).toHaveBeenCalledWith({where: {id: '1'}})
  });
});

// describe('remove', () => {
//     let service: TasksService;
//    const prismaMock = {
//     task: { 
//       findUnique: jest.fn<(...args:unknown[])=>Promise<unknown|null>>(), 
//       delete: jest.fn<(...args:unknown[])=>Promise<unknown|null>>(), 
//       findMany: jest.fn<(...args:unknown[])=>Promise<unknown|null>>() 
//     }
//   };

//   beforeEach(async () => {
//     const module = await Test.createTestingModule({
//       providers: [TasksService, { provide: PrismaService, useValue: prismaMock }]
//     }).compile();

//     service = module.get(TasksService);
//     jest.clearAllMocks();
//   });

  
//     it('remove memanggil delete untuk id yang ada', async() => {
//     prismaMock.task.findUnique.mockResolvedValue({id : '1'});
//     prismaMock.task.delete.mockRejectedValue({id: '1'})
//     await service.remove('1');

//     expect(prismaMock.task.delete).toHaveBeenCalledWith({where: {id: '1'}})
//   });
// })
