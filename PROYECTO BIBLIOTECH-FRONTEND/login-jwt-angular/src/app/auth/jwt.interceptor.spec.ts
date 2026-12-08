import { TestBed } from '@angular/core/testing';
import { HttpRequest, HttpHandler } from '@angular/common/http';
import { AuthService } from './auth.service';
import { JwtInterceptor } from './jwt.interceptor';

describe('JwtInterceptor', () => {
 let interceptor: JwtInterceptor;
  let authServiceSpy: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('AuthService', ['getToken']);

    TestBed.configureTestingModule({
      providers: [
        JwtInterceptor,
        { provide: AuthService, useValue: spy }
      ]
    });

    interceptor = TestBed.inject(JwtInterceptor);
    authServiceSpy = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
  });

  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });

  it('should add Authorization header if token exists', () => {
    authServiceSpy.getToken.and.returnValue('fake-token');

    const reqMock = new HttpRequest('GET', '/api/test');
    const handlerMock: HttpHandler = {
      handle: jasmine.createSpy('handle')
    };

    interceptor.intercept(reqMock, handlerMock);

    expect(handlerMock.handle).toHaveBeenCalled();
    const modifiedReq = (handlerMock.handle as jasmine.Spy).calls.argsFor(0)[0];
    expect(modifiedReq.headers.get('Authorization')).toBe('Bearer fake-token');
  });

  it('should not add Authorization header if token does not exist', () => {
    authServiceSpy.getToken.and.returnValue(null);

    const reqMock = new HttpRequest('GET', '/api/test');
    const handlerMock: HttpHandler = {
      handle: jasmine.createSpy('handle')
    };

    interceptor.intercept(reqMock, handlerMock);

    expect(handlerMock.handle).toHaveBeenCalled();
    const modifiedReq = (handlerMock.handle as jasmine.Spy).calls.argsFor(0)[0];
    expect(modifiedReq.headers.has('Authorization')).toBeFalse();
  });
});